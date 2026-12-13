import { useEffect, useRef, useState } from "react";
import { Back, Button, Group, Meta, Notice, Row } from "./ui";
import "./manual.css";
type Draft = {
  id: string;
  module: string;
  title: string;
  state: string;
  edition?: string;
  actual?: number;
  raw: string;
};
type Catalog = {
  modules: { id: string; name: string; teacher?: string }[];
  connected: boolean;
  drafts: Draft[];
};
const statuses: Record<string, string> = {
  queued: "Prêt à traiter",
  offered: "Prêt pour Codex",
  review: "À contrôler",
  late: "Réponse tardive",
  uncertain: "Envoi à vérifier",
  published: "Dans la bibliothèque",
};
const messages: Record<string, string> = {
  offered:
    "Dans votre fil Codex Ilm, écrivez « prêt » pour lancer le traitement. Votre accord reste valable 24 heures.",
  key: "Clé absente ou refusée. Vérifiez votre clé API Anthropic et l’accès à Opus 5.5.",
  count: "Comptage indisponible. Aucune génération lancée.",
  unavailable: "Accès à Opus 5.5 non confirmé. Aucune génération lancée.",
  length:
    "Le texte est trop long pour garantir le traitement dans la limite de 1,20 €. Aucun appel de génération.",
  invalid: "Vérifiez le titre et la transcription intégrale.",
  rejected:
    "Requête refusée par Anthropic. Vérifiez l’accès et le crédit. Aucun nouvel essai automatique.",
  busy: "Une génération est déjà en cours ou son coût reste à vérifier. Aucun second envoi.",
  review:
    "La réponse n’a pas satisfait les contrôles. L’original est conservé. Aucun nouvel envoi.",
  late: "Réponse reçue hors délai. L’original est conservé, publication suspendue.",
  uncertain:
    "L’issue de la génération reste à vérifier. Aucun second envoi. Actualisez le statut.",
  duplicate: "Cette transcription est déjà enregistrée. Aucun nouvel envoi.",
};
async function request<T>(body?: Record<string, unknown>): Promise<T> {
  const r = await fetch("/api/manual", {
    method: body ? "POST" : "GET",
    headers: { "X-Ilm": "2", "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    redirect: "error",
  });
  const data = await r.json();
  if (!r.ok && !data.state) throw Error();
  return data;
}
export function AddButton() {
  return (
    <button
      id="add-course"
      className="manualLaunch"
      onClick={() => {
        location.hash = "add";
      }}
    >
      <span aria-hidden="true">＋</span>Ajouter un cours
    </button>
  );
}
export function Manual({
  exit,
  select,
}: {
  exit: () => void;
  select: (v: string) => void;
}) {
  const [catalog, set] = useState<Catalog>(),
    [draft, show] = useState<Draft>(),
    [moduleId, choose] = useState(""),
    [title, name] = useState(""),
    [raw, write] = useState(""),
    [complete, confirm] = useState(false),
    [busy, wait] = useState(""),
    [error, tell] = useState(""),
    [agree, approve] = useState(false);
  const credential = useRef<HTMLInputElement>(null),
    lock = useRef(false);
  const bytes = new TextEncoder().encode(raw).length;
  const valid =
    complete &&
    moduleId &&
    title.trim() &&
    bytes < 200000 &&
    raw.replace(/[^\p{L}\p{N}]/gu, "").length >= 20;
  useEffect(() => {
    let mounted = true;
    request<Catalog>()
      .then((c) => {
        if (mounted) {
          set(c);
          choose(c.modules[0].id);
        }
      })
      .catch(() => {
        if (mounted) tell("Impossible de charger la bibliothèque.");
      });
    return () => {
      mounted = false;
    };
  }, []);
  async function action(label: string, fn: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    wait(label);
    tell("");
    try {
      await fn();
    } catch {
      tell(
        "Connexion interrompue. Vérifiez le statut avant toute nouvelle action.",
      );
    } finally {
      wait("");
      lock.current = false;
    }
  }
  async function detail(id: string) {
    const d = await request<Draft>({ op: "detail", id });
    show(d);
    approve(false);
    window.scrollTo(0, 0);
  }
  function store() {
    if (!valid) return;
    void action("Conservation de l’original…", async () => {
      const d = await request<Draft>({
        op: "store",
        title,
        moduleId,
        raw,
        complete,
      });
      if (d.state === "duplicate") {
        if (d.edition) {
          select(d.edition);
          return;
        }
        if (d.id) await detail(d.id);
        tell(messages.duplicate);
      } else if (d.id) await detail(d.id);
      else tell(messages[d.state] ?? "Enregistrement non confirmé.");
    });
  }
  const [direct, mode] = useState(false);
  function generate() {
    if (!agree || !draft || draft.state !== "queued") return;
    const assisted = !catalog?.connected && !direct;
    const secret = credential.current?.value.trim();
    if (credential.current) credential.current.value = "";
    void action(
      assisted
        ? "Préparation…"
        : "Vérification du plafond et préparation des supports…",
      async () => {
        const r = await request<Draft>({
          op: assisted ? "offer" : "generate",
          id: draft.id,
          consent: true,
          cap: 1200000,
          model: "claude-opus-5-5",
          credential: secret,
        });
        if (r.edition) {
          show({ ...draft, ...r });
          select(r.edition);
          return;
        }
        await detail(draft.id);
        if (r.state !== "offered")
          tell(messages[r.state] ?? "Vérifiez le statut du cours.");
      },
    );
  }
  return (
    <div className="manual study" aria-busy={!!busy}>
      <Back run={exit} />
      <div className="cap">Bibliothèque · Import privé</div>
      <h1>{draft ? "Préparer les supports" : "Ajouter un cours"}</h1>
      {!catalog && !error && <Meta>Ouverture…</Meta>}
      {!catalog && error && (
        <Button id="manual-refresh" run={() => location.reload()}>
          Réessayer
        </Button>
      )}
      {catalog && !draft && (
        <>
          <div className="manualPage">
            <label>
              Module
              <select
                value={moduleId}
                id="manual-module"
                onChange={(e) => choose(e.target.value)}
              >
                {catalog.modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                    {m.teacher ? " · " + m.teacher : ""}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Titre de la séance
              <input
                id="manual-title"
                autoComplete="off"
                maxLength={140}
                value={title}
                onChange={(e) => name(e.target.value)}
                placeholder="Ex. Séance 2 · Les causes"
              />
            </label>
            <label>
              Transcription intégrale
              <textarea
                id="manual-source"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                autoCapitalize="off"
                dir="auto"
                placeholder="Collez ici le texte intégral de Granola, y compris les interventions en arabe…"
                value={raw}
                onChange={(e) => {
                  write(e.target.value);
                  confirm(false);
                }}
              />
            </label>
            <Meta>
              {raw.length
                ? Array.from(raw).length.toLocaleString("fr-FR") +
                  " caractères · " +
                  Math.ceil(bytes / 1000) +
                  " ko"
                : "Français et arabe · 200 ko maximum"}
            </Meta>
            {bytes >= 200000 && (
              <p role="alert">
                Texte trop volumineux. Aucun passage n’a été coupé.
              </p>
            )}
            <label className="confirm">
              <input
                type="checkbox"
                id="manual-complete"
                checked={complete}
                onChange={(e) => confirm(e.target.checked)}
              />
              J’ai collé toute la transcription, du début à la fin.
            </label>
            <button
              className="primary"
              id="manual-store"
              onClick={store}
              disabled={!valid || !!busy}
            >
              Enregistrer et continuer
            </button>
            <Meta>
              Copie privée chiffrée. Aucun envoi à Claude à cette étape.
            </Meta>
          </div>
          {catalog.drafts.length > 0 && (
            <Group title="Imports à retrouver">
              {catalog.drafts.map((d, i) => (
                <Row
                  id={"manual-draft-" + i}
                  key={d.id}
                  desc={d.module + " · " + statuses[d.state]}
                  run={() => void action("Ouverture…", () => detail(d.id))}
                >
                  {d.title}
                </Row>
              ))}
            </Group>
          )}
        </>
      )}
      {catalog && draft && (
        <div className="manualPage">
          <div className="cap">{statuses[draft.state]}</div>
          <h2>{draft.title}</h2>
          <Meta>
            {draft.module} ·{" "}
            {Array.from(draft.raw).length.toLocaleString("fr-FR")} caractères
          </Meta>
          <details>
            <summary>Relire l’original</summary>
            <p dir="auto" className="manualText">
              {draft.raw}
            </p>
          </details>
          {draft.state === "queued" ? (
            <>
              <div className="manualCost">
                <b>Claude Opus 5.5</b>
                <strong>1,20 € TTC max.</strong>
              </div>
              <Meta>
                Cours structuré, correction, synthèse, fiches, schémas,
                vocabulaire et exercices selon les passages fiables. Les
                éléments incertains restent à vérifier.
              </Meta>
              {!catalog.connected && (
                <>
                  <label>
                    Traitement
                    <select
                      id="manual-mode"
                      value={direct ? "direct" : "assisted"}
                      onChange={(e) => {
                        mode(e.target.value === "direct");
                        approve(false);
                      }}
                    >
                      <option value="assisted">
                        Via mon fil Codex · sans ressaisie
                      </option>
                      <option value="direct">Ici avec ma clé Anthropic</option>
                    </select>
                  </label>
                  {direct ? (
                    <>
                      <label>
                        Clé API Anthropic
                        <input
                          ref={credential}
                          id="manual-credential"
                          type="password"
                          autoComplete="off"
                          spellCheck={false}
                          autoCorrect="off"
                          autoCapitalize="off"
                          placeholder="Clé à usage ponctuel"
                        />
                      </label>
                      <Meta>
                        Votre clé passe uniquement par le serveur privé vers
                        Anthropic. Elle n’est pas enregistrée. Vous pouvez
                        revenir plus tard.
                      </Meta>
                    </>
                  ) : (
                    <Meta>
                      Après confirmation, écrivez « prêt » dans votre fil Codex
                      Ilm. Ce fil pourra alors récupérer uniquement cette copie
                      pendant 24 heures et utiliser la clé déjà protégée.
                    </Meta>
                  )}
                </>
              )}
              <label className="confirm">
                <input
                  type="checkbox"
                  id="manual-agree"
                  checked={agree}
                  onChange={(e) => approve(e.target.checked)}
                />
                J’autorise le comptage et une génération pour ce texte avec mon
                crédit existant, sans recharge. Frais et taxes compris, 1 $ me
                coûte au maximum 2 €.
              </label>
              <button
                id="manual-generate"
                className="primary"
                disabled={!agree || !!busy}
                onClick={generate}
              >
                {!catalog.connected && !direct
                  ? "Confier à Codex"
                  : "Générer avec Opus 5.5"}
              </button>
              {(catalog.connected || direct) && (
                <Meta>
                  Gardez la page ouverte pendant le traitement. Aucun renvoi
                  automatique.
                </Meta>
              )}
            </>
          ) : draft.state === "offered" ? (
            <>
              <Notice title="Transcription enregistrée">
                {messages.offered}
              </Notice>
              <Button
                id="manual-withdraw"
                run={() =>
                  void action("Retrait…", async () => {
                    await request({ op: "withdraw", id: draft.id });
                    await detail(draft.id);
                  })
                }
              >
                Retirer l’autorisation avant envoi
              </Button>
            </>
          ) : draft.edition ? (
            <Button
              id="manual-open"
              cls="primary"
              run={() => select(draft.edition!)}
            >
              Ouvrir mon cours
            </Button>
          ) : (
            <p>{messages[draft.state]}</p>
          )}
          {draft.actual != null && (
            <Meta>
              Usage API hors taxes · {(draft.actual / 1000000).toFixed(4)} $
            </Meta>
          )}
          <Button
            id="manual-status"
            run={() => void action("Vérification…", () => detail(draft.id))}
          >
            Actualiser le statut
          </Button>
        </div>
      )}
      {busy && <p role="status">{busy}</p>}
      {error && <Notice title="Import privé">{error}</Notice>}
    </div>
  );
}
