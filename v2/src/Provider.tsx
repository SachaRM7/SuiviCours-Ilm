import { useRef, useState } from "react";
import { Meta } from "./ui";

const errors: Record<string, string> = {
  invalid: "Vérifiez que la clé est complète, sans espace à l’intérieur.",
  key: "Anthropic a refusé la clé. Vérifiez qu’elle est encore active.",
  model:
    "Cette clé ne donne pas accès à Opus 5.5 avec les réponses structurées.",
  rate: "Anthropic limite les vérifications pour le moment. Réessayez plus tard.",
  offline: "Impossible de joindre Anthropic. Aucune nouvelle clé enregistrée.",
};

export function Provider({
  connected,
  change,
  compact = false,
}: {
  connected: boolean;
  change: (on: boolean) => void;
  compact?: boolean;
}) {
  const field = useRef<HTMLInputElement>(null),
    lock = useRef(false);
  const [busy, wait] = useState(false),
    [message, tell] = useState(""),
    [edit, show] = useState(!connected),
    [remove, ask] = useState(false);
  async function submit(disconnect = false) {
    if (lock.current) return;
    const credential = field.current?.value.trim();
    if (!disconnect && !credential) {
      tell(errors.invalid);
      return;
    }
    if (field.current) field.current.value = "";
    lock.current = true;
    wait(true);
    tell("");
    try {
      const res = await fetch("/api/provider", {
        method: "POST",
        headers: { "X-Ilm": "2", "Content-Type": "application/json" },
        body: JSON.stringify(
          disconnect
            ? { action: "disconnect" }
            : { action: "connect", credential },
        ),
        cache: "no-store",
        redirect: "error",
      });
      if (!res.ok) throw Error();
      const { state } = await res.json();
      if (state !== (disconnect ? "disconnected" : "connected")) {
        tell(errors[state] ?? errors.offline);
        return;
      }
      change(!disconnect);
      show(disconnect);
      ask(false);
      tell(
        disconnect
          ? "Clé retirée de l’application."
          : "Connexion vérifiée. Vous pouvez utiliser Opus dans Ilm.",
      );
    } catch {
      tell(
        "Connexion interrompue. Vérifiez l’état depuis le menu avant de réessayer.",
      );
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  const content = (
    <>
      {connected && <b className="providerOk">✓ Opus 5.5 connecté</b>}
      {edit && (
        <>
          <label>
            Clé API Anthropic
            <input
              ref={field}
              id="provider-key"
              type="password"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={520}
              placeholder="sk-ant-…"
              disabled={busy}
            />
          </label>
          <Meta>
            Ilm vérifie la clé auprès d’Anthropic puis la conserve chiffrée sur
            le serveur privé. Aucun cours ni aucune réponse ne sont envoyés à
            cette étape.
          </Meta>
          <button
            id="provider-connect"
            className="primary"
            disabled={busy}
            onClick={() => void submit()}
          >
            {busy
              ? "Vérification…"
              : connected
                ? "Vérifier et remplacer"
                : "Vérifier et enregistrer"}
          </button>
          {connected && (
            <button
              className="link"
              disabled={busy}
              onClick={() => {
                show(false);
                tell("");
              }}
            >
              Annuler
            </button>
          )}
        </>
      )}
      {connected && !edit && (
        <>
          <Meta>
            Vous pouvez créer les supports d’un cours et faire corriger vos
            réponses sans ressaisir la clé. Seul un appui sur le bouton de
            génération ou de correction lance un traitement payant.
          </Meta>
          {remove ? (
            <>
              <Meta>
                Retirer la clé de cette application ? Vos cours et corrections
                seront conservés. La clé restera active chez Anthropic.
              </Meta>
              <button
                id="provider-confirm"
                className="primary"
                disabled={busy}
                onClick={() => void submit(true)}
              >
                Confirmer le retrait
              </button>
              <button disabled={busy} onClick={() => ask(false)}>
                Annuler
              </button>
            </>
          ) : (
            <div className="actions">
              <button
                className="link"
                onClick={() => {
                  show(true);
                  tell("");
                }}
              >
                Remplacer la clé
              </button>
              <button
                id="provider-remove"
                className="link"
                onClick={() => {
                  ask(true);
                  tell("");
                }}
              >
                Retirer la clé
              </button>
            </div>
          )}
        </>
      )}
      {message && <div role="status">{message}</div>}
    </>
  );
  return compact ? (
    <details className="linkProvider">
      <summary>Connecter Opus 5.5</summary>
      <div className="manualPage">{content}</div>
    </details>
  ) : (
    <div className="manualPage">{content}</div>
  );
}
