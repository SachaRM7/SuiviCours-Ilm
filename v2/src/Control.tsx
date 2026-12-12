import { useState } from "react";
import { bookId } from "./corpus";
import type { Action } from "./operations";
import type { Job, Costs, Control } from "./useControl";
import { Button, Back, Group, Row, Cover, Meta, Notice } from "./ui";
import type { Study } from "./study";

const phases: Record<string, string> = {
  detected: "Détectée",
  receiving: "Réception en cours",
  stored: "Original conservé",
  queued: "En file",
  reserved: "Coût réservé",
  uncertain: "Accusé attendu",
  building: "Production en cours",
  done: "Contrôle de publication",
  published: "Accessible en partie",
  unknown: "Coût à rapprocher",
  invalid: "Schéma à reprendre",
  decision: "Rattachement à préciser",
  deferred: "Décision reportée",
  refused: "Rattachement refusé",
  cancelled: "Traitement abandonné",
  protected: "Droits à revoir",
  late: "Retour tardif isolé",
  ceiling: "Plafond atteint",
  not_sent: "Non envoyé",
  failed: "Contrôle interrompu",
  chosen: "Choix reçu",
  resume: "Reprise",
  recheck: "Requalification",
  reconciling: "Rapprochement",
};
const key = (j: Job) => j.source + "-" + j.revision;
const title = (j: Job) =>
  j.source === "planned" ? "Mesurer un rectangle" : "Une aire, deux langues";
function Budget({ cost: c, cap }: { cost: Costs; cap: number }) {
  return (
    <section className="costs">
      <div className="cap">
        Exposition fictive · {c.actual + c.held} sur {cap}
      </div>
      <meter
        min={0}
        max={cap}
        value={c.actual + c.held}
        aria-label="Exposition locale"
      />
      <div className="totals">
        {[
          ["Confirmé", c.actual],
          ["Réservé", c.held - c.uncertain],
          ["Incertain", c.uncertain],
        ].map(([k, v]) => (
          <div key={k}>
            <strong>{v}</strong>
            <Meta>{k}</Meta>
          </div>
        ))}
      </div>
      <Meta>
        Estimation cumulée · {c.estimates} unités fictives.{" "}
        {c.unknown ? c.unknown + " coût en attente." : "Aucun coût en attente."}{" "}
        Aucun paiement.
      </Meta>
    </section>
  );
}
export function ControlRoom({ s, control }: { s: Study; control: Control }) {
  const { board: b, message, send } = control;
  const n = s.nav,
    p = n.page;
  const [ask, choose] = useState<string>();
  const go = (sf: 26 | 27 | 28 | 29, shipment?: string) =>
    n.go({ sf, shipment });
  if (!b || s.model.offline)
    return (
      <>
        <Back run={n.back} />
        <Notice title="Centre indisponible">
          {s.model.offline
            ? "Copie hors connexion. Aucun pilotage transmis."
            : "Lecture du registre local…"}
        </Notice>
      </>
    );
  const j = b.jobs.find((x) => key(x) === p.shipment);
  function action(id: Action, text: string, option = "", confirm = false) {
    const name = id + (option ? "-" + option : "");
    return (
      <Button
        id={name}
        key={name}
        run={() => {
          if (confirm && ask !== name + "." + b!.version)
            return choose(name + "." + b!.version);
          choose(undefined);
          void send(id, option);
        }}
      >
        {confirm && ask === name + "." + b!.version
          ? "Confirmer · " + text
          : text}
      </Button>
    );
  }
  const rows = b.jobs.map((x) => (
    <Row
      key={key(x)}
      id={"job-" + key(x)}
      cover={x.source === "planned" ? 3 : 1}
      desc={
        phases[x.phase] +
        " · r" +
        x.revision +
        " · " +
        x.cost.effects +
        " effets"
      }
      run={() => go(28, key(x))}
    >
      {title(x)}
    </Row>
  ));
  const tools = (
    <div className="actions">
      <Button icon="stack" id="settings" run={() => go(27)}>
        Accès et préférences
      </Button>
      <Button id="protection" icon="book" run={() => go(26)}>
        Protection
      </Button>
      <Button id="exceptions" icon="flag" run={() => go(29)}>
        Interventions
      </Button>
    </div>
  );
  const latest = b.audit.at(-1);
  function detail(x: Job) {
    const option = key(x);
    const e = s.model.data.books.find(
      (e) => e.id.source === x.source && e.id.revision === x.revision,
    );
    return (
      <>
        <div className="opening">
          <div>
            <div className="cap">
              {x.source === "planned" ? "Séance planifiée" : "Séance ajoutée"} ·
              Révision {x.revision}
            </div>
            <h1>{title(x)}</h1>
          </div>
          <Cover num={3} />
        </div>
        <Notice title={phases[x.phase]}>
          {x.reason === "ambiguous"
            ? "Deux modules possibles"
            : x.reason || "Source fictive · " + x.via}{" "}
          · {x.received} lignes · {x.pages} page{x.pages > 1 ? "s" : ""} ·{" "}
          {x.size ?? "…"} octets
        </Notice>
        {e && (
          <Button
            cls="primary"
            id="read-produced"
            run={() => n.go({ sf: 4, book: bookId(e) })}
          >
            Ouvrir la séance
          </Button>
        )}
        <Group title="Chemin de production">
          <ol className="trail">
            {[
              ["Original intégral", x.size],
              ["Rattachement et file", x.receipt],
              ["Production terminée", x.completed],
              ["Publication contrôlée", e],
            ].map(([name, value], i) => (
              <li className={value ? "done" : ""} key={i}>
                {String(name)} <span>{value ? "Confirmé" : "En attente"}</span>
              </li>
            ))}
          </ol>
          <Meta>
            Reçu · {x.receipt || "absent"} · Travail{" "}
            {x.completed ? "done" : "non terminé"} · Version publiée{" "}
            {x.publication || "non exposée"}
          </Meta>
          {e && (
            <Meta>
              Source r{x.revision} → correction → cours → connaissances. Schéma
              lié au calcul et au terme.{" "}
              {x.wordRemoved
                ? "Terme et schéma retirés."
                : "Trois passages autonomes sur quatre."}{" "}
              Condition inaudible écartée. Modèle fictif · consignes v1.
            </Meta>
          )}
        </Group>
        {e && x.example && (
          <Notice title="Exemple ajouté par l’IA simulée">
            {x.example} · dimensions exprimées en centimètres. Cet exemple
            calculé est distinct des paroles du professeur.
          </Notice>
        )}
        {!!x.provenance.length && (
          <details>
            <summary>Produits et dépendances · {x.provenance.length}</summary>
            {x.provenance.map((a) => (
              <p className="meta" key={a.digest}>
                {a.unit} · {a.contract} · {a.digest}
                <br />
                Origine · {a.parents.join(" + ") || "segment original"}
              </p>
            ))}
          </details>
        )}
        <Budget cost={x.cost} cap={b!.cap} />
        <div className="actions">
          {["decision", "deferred"].includes(x.phase) && (
            <Button id="resolve" run={() => go(29, option)}>
              Examiner le dossier
            </Button>
          )}
          {x.phase === "unknown" &&
            action("reconcile", "Rapprocher le reçu sans renvoi", option)}
          {["invalid", "not_sent", "ceiling"].includes(x.phase) &&
            action("retry", "Reprendre l’étape sûre", option)}
          {x.phase === "protected" &&
            action("recheck", "Requalifier cette version", option, true)}
          {x.phase === "published" &&
            !x.wordRemoved &&
            action("withdrawWord", "Retirer le passage du mot", option, true)}
          {x.phase === "published" &&
            x.source === "planned" &&
            !b!.jobs.some((t) => t.revision === 2) &&
            action("correct", "Nouvelle révision fictive", option, true)}
          {!["published", "cancelled", "protected", "refused"].includes(
            x.phase,
          ) && action("cancel", "Abandonner le traitement", option, true)}
        </div>
      </>
    );
  }
  function panel() {
    if (!b) return null;
    if (!b.signed)
      return (
        <>
          <h1>Session fictive fermée</h1>
          <Meta>
            Le dossier reste repéré. Après identification, relisez les droits.
            Aucune action antérieure ne sera exécutée.
          </Meta>
          {action("signin", "Se réidentifier")}
        </>
      );
    if (p.sf === 26)
      return (
        <>
          <h1>Protection des données</h1>
          <Notice title="Sauvegarde non réalisée">
            Seuls les originaux fictifs et leurs versions locales sont conservés
            dans le banc.
          </Notice>
          <Group title="Inventaire">
            <Meta>
              {b.jobs.filter((x) => x.size).length} originaux ·{" "}
              {b.jobs.filter((x) => x.publication).length} publications. Les PDF
              sont des copies de consultation.
            </Meta>
            <Meta>
              Empreintes des transferts contrôlées à réception. Restauration
              réelle indisponible. Aucun transfert vers un service de stockage.
            </Meta>
          </Group>
        </>
      );
    if (p.sf === 27)
      return (
        <>
          <h1>Accès et préférences</h1>
          <Group title="Compte fictif">
            <Meta>
              Époque {b.epoch} · Accès au cours{" "}
              {b.subject ? "autorisé" : "retiré"} · Détection{" "}
              {b.token ? "autorisée" : "révoquée"}.
            </Meta>
            <div className="actions">
              {b.token && action("token", "Révoquer le jeton du Dot", "", true)}
              {b.subject
                ? action(
                    "subject",
                    "Retirer le droit aux cours produits",
                    "",
                    true,
                  )
                : action("restoreSubject", "Rétablir sans republier", "", true)}
              {action("signout", "Fermer la session fictive", "", true)}
            </div>
          </Group>
          <Group title="Notifications internes">
            <Meta>
              Avis regroupés après publication · aucun envoi distant. Les
              demandes de décision restent séparées.
            </Meta>
            {action(
              "alerts",
              b.alerts ? "Désactiver les avis" : "Activer les avis",
            )}
            {action(
              "quiet",
              b.quiet
                ? "Sortir de la plage silencieuse"
                : "Simuler la plage silencieuse",
            )}
          </Group>
          <Group title="Surveillance fictive">
            <Meta>
              Un balayage autorisé par scénario automatique. Rattachement au
              module existant seulement. Une pause conserve les intentions.
            </Meta>
            {action(
              b.paused ? "resume" : "pause",
              b.paused ? "Reprendre" : "Mettre en pause",
            )}
          </Group>
        </>
      );
    if (p.sf === 29)
      return (
        <>
          <h1>Interventions</h1>
          {b.jobs.some((x) => ["decision", "deferred"].includes(x.phase)) ? (
            b.jobs
              .filter((x) => ["decision", "deferred"].includes(x.phase))
              .map((x) => (
                <section className="leaf" key={key(x)}>
                  <div className="cap">
                    Dossier v{b.version} ·{" "}
                    {latest?.at.slice(0, 16).replace("T", " ")} UTC
                  </div>
                  <h2>{title(x)}</h2>
                  <p>
                    Deux modules possibles pour le professeur T. L’événement E2
                    et le thème des mesures orientent vers M. Le titre seul
                    reste insuffisant.
                  </p>
                  <Meta>
                    Module N également signalé. En l’absence de preuve
                    suffisante, reporter. Aucune décision doctrinale proposée.
                  </Meta>
                  <div className="actions">
                    {action("review", "Confirmer le module M", key(x), true)}
                    {action("defer", "Reporter", key(x))}
                    {action("refuse", "Refuser", key(x), true)}
                  </div>
                </section>
              ))
          ) : (
            <Meta>
              Aucun rattachement à décider. Les passages incertains restent
              isolés.
            </Meta>
          )}
          <Group title="Secours volontaires">
            <Meta>
              Uniquement les témoins préremplis. Création dans M ou récupération
              du témoin court par collage, simulation de deux parties audio
              ordonnées ou support joint. Aucun microphone. Une identité déjà
              reçue ne crée pas de doublon.
            </Meta>
            {[
              "Création",
              "Collage",
              "Audio · parties 1 et 2",
              "Support ajouté",
            ].map((t, i) =>
              action(
                "fallback",
                t,
                ["creation", "collage", "audio", "support"][i],
                true,
              ),
            )}
          </Group>
        </>
      );
    if (p.shipment)
      return j ? (
        detail(j)
      ) : (
        <Notice title="Dossier protégé">
          Accès retiré. Vérifiez les préférences.
        </Notice>
      );
    const available = b.jobs.filter((x) => x.phase === "published").length;
    return (
      <>
        <div className="title">
          <div className="cap">Production locale · Double fictif</div>
          <h1>Centre de contrôle</h1>
          <Meta>
            État v{b.version} · {latest?.at.slice(11, 19) ?? "en attente"} UTC ·{" "}
            {b.scans} balayage
          </Meta>
        </div>
        <div className="feature">
          <Cover num={0} />
          <div>
            <div className="cap">
              {b.paused
                ? "En pause"
                : !b.subject
                  ? "Droit retiré"
                  : b.token
                    ? "Fenêtre de recette"
                    : "Jeton révoqué"}
            </div>
            <h2>
              {available} sur {b.jobs.length} accessibles
            </h2>
            <Meta>
              {b.mode === "manual"
                ? "Détection fermée · secours sur demande."
                : "Seuls les passages contrôlés sont publiés."}
            </Meta>
            {action(
              b.paused ? "resume" : "pause",
              b.paused ? "Reprendre" : "Mettre en pause",
            )}
          </div>
        </div>
        {b.notice > 0 && (
          <Notice title="Nouveaux supports disponibles">
            {b.notice}{" "}
            {b.notice === 1 ? "publication" : "publications regroupées"} · avis
            interne
          </Notice>
        )}
        <div className="pair">
          <div>
            <Group title="Séances et traitements">
              {rows.length ? rows : <Meta>Aucun original visible.</Meta>}
            </Group>
            {tools}
          </div>
          <aside>
            <Group title="Coûts et limites">
              <Budget cost={b.cost} cap={b.cap} />
            </Group>
          </aside>
        </div>
        <Group title="Journal local">
          <details>
            <summary>Afficher les opérations</summary>
            {b.audit
              .slice()
              .reverse()
              .map((x) => (
                <p className="meta" key={x.version}>
                  {x.at.slice(11, 19)} UTC · v{x.version} · {x.actor} ·{" "}
                  {x.action} · {phases[x.phase] ?? x.phase} · {x.effects} effets
                  {x.reason ? " · " + x.reason : ""}
                </p>
              ))}
          </details>
        </Group>
      </>
    );
  }
  return (
    <div className="control">
      {n.previous ? (
        <Back run={n.back} />
      ) : (
        <Button id="home-production" run={() => n.go({ sf: 1 })}>
          Accueil
        </Button>
      )}
      <div role="status">{message}</div>
      {panel()}
    </div>
  );
}
