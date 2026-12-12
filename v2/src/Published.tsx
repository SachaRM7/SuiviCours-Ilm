import { useRef, useState } from "react";
import { bookId, get, ref, check, type Edition } from "./corpus";
import { practice, type Bound } from "./learning";
import { application, produced } from "./delivered";
import { groups, observations, plan, complete } from "./pedagogy";
import { requireDelivery } from "./permission";
import { enqueue, storageKey, visible, pin, disk } from "./store";
import { Back, Button, Group, Row, Cover, Meta, Arabic } from "./ui";
import type { Study } from "./study";

function record(s: Study, e: Edition) {
  const item = ref(e, "recall"),
    app = application(e, s.model.data);
  const w = { ...s.model.lab, items: app ? { [item]: app } : {} };
  const map = groups(s.entries, w);
  const obs = observations(map, w, new Set(s.model.entries.map((x) => x.op)));
  const pending = [...map.values()].find((x) => !complete(x));
  const suggestion = plan(w, obs, pending ? [item] : [], 1).picks[0];
  return { item, app, map, obs, pending, suggestion };
}
export function Recent({ s }: { s: Study }) {
  const books = s.model.data.books.filter(
    (e) => produced(e) && e.current === e.version,
  );
  if (!books.length) return null;
  return (
    <Group title="Séances produites">
      {books.map((e) => {
        const { pending, suggestion } = record(s, e);
        return (
          <Row
            key={bookId(e)}
            id={"new-" + e.id.course}
            cover={e.number}
            desc={
              pending
                ? "Reprendre l’exercice"
                : suggestion
                  ? suggestion.reason
                  : "Lire et retrouver le bilan"
            }
            run={() => s.nav.go({ sf: 4, book: bookId(e) })}
          >
            {e.title} · v{e.version}
          </Row>
        );
      })}
    </Group>
  );
}
export function Published({ s }: { s: Study }) {
  const { model: m, book: e, nav: n } = s;
  const { item, app, map, obs, pending, suggestion } = record(s, e);
  const book = bookId(e),
    trial = n.page.trial ?? "",
    events = map.get(trial) ?? [];
  const sf = n.page.sf,
    day = m.lab.day;
  const key = storageKey(m.data) + "." + m.data.epoch + ".answer." + trial;
  const [answer, set] = useState(() => localStorage.getItem(key) ?? "");
  const [note, status] = useState("");
  const busy = useRef(false);
  async function write(
    id: string,
    actions: [string, string?][],
    dest: 17 | 18,
  ) {
    if (busy.current) return;
    if (e.current !== e.version)
      return status("Version précédente. La saisie est conservée à part.");
    busy.current = true;
    try {
      await requireDelivery(m, item);
      const prior =
        groups(visible(m), { ...m.lab, items: { [item]: app! } }).get(id) ?? [];
      check(prior.length === (map.get(id)?.length ?? 0));
      let order = Math.max(
        Date.now(),
        ...s.entries
          .filter((x) => x.value.kind === "practice")
          .map((x) => practice(x).order + 1),
      );
      for (const [action, value] of actions) {
        const operation = crypto.randomUUID();
        const b: Bound = {
          cmd: {
            schema: "ilm.practice/1",
            operation,
            attempt: id,
            item,
            lane: "review",
            expected: prior.length,
            action,
            value: value ?? null,
          },
          epoch: m.data.epoch,
          previous: prior.at(-1)?.cmd.operation ?? null,
          day,
          order: order++,
        };
        enqueue(
          m,
          {
            kind: "practice",
            text: JSON.stringify(b),
            anchor: item,
            quote: get(e, "recall")!.body[0],
          },
          undefined,
          false,
          "pc-" + operation,
          operation,
        );
        prior.push(b);
      }
      s.refresh();
      if (dest === 18) localStorage.removeItem(key);
      if (sf !== dest) n.go({ sf: dest, trial: id, book });
    } catch {
      status(
        "Action interrompue. Vérifiez la version et les droits. Votre saisie reste locale.",
      );
    } finally {
      busy.current = false;
    }
  }
  const start = () =>
    void write(
      pending?.[0].cmd.attempt ?? crypto.randomUUID(),
      pending ? [] : [["start"]],
      17,
    );
  const more = (
    <div className="actions">
      <Button id="results" run={() => n.go({ sf: 21, book })}>
        Historique
      </Button>
      <Button id="edition" run={() => n.go({ sf: 6, part: 2, book })}>
        Original et versions
      </Button>
    </div>
  );
  const read = (part = 2) => n.go({ sf: 5, part, kind: "course", book });
  function body() {
    if (sf === 4 || sf === 15)
      return (
        <>
          <div className="opening">
            <div>
              <div className="cap">
                Géométrie appliquée · {e.id.course} · v{e.version}
              </div>
              <h1>{e.title}</h1>
            </div>
            <Cover num={e.number} />
          </div>
          <div className="feature">
            <Cover num={5} />
            <div>
              <div className="cap">Publication partielle</div>
              <h2>De la mesure à l’aire</h2>
              <Meta>
                Une exception inaudible reste à l’écart. Chaque passage proposé
                se lit indépendamment.
              </Meta>
              {get(e, "course") && (
                <Button id="read-area" cls="primary" run={() => read()}>
                  Lire le calcul
                </Button>
              )}
            </div>
          </div>
          <div className="pair">
            <div>
              <Group title="Passages">
                {e.items
                  .filter((r) => r.kind === "course")
                  .map((r) => (
                    <Row
                      key={r.part}
                      id={"produced-part" + r.part}
                      icon="book"
                      desc={
                        r.part === 3
                          ? "Auteur inconnu · citation rapportée"
                          : "Professeur fictif · passage " + r.part
                      }
                      run={() => read(r.part)}
                    >
                      {r.title}
                    </Row>
                  ))}
              </Group>
              <Group title="Supports liés">
                {get(e, "image") && (
                  <Row
                    id="produced-graphic"
                    icon="tree"
                    desc="Relation · calcul et vocabulaire"
                    run={() => n.go({ sf: 7, book })}
                  >
                    Des dimensions à l’aire
                  </Row>
                )}
                {(["summary", "sheet"] as const).map(
                  (k) =>
                    get(e, k) && (
                      <Row
                        key={k}
                        id={"produced-" + k}
                        icon="stack"
                        desc={get(e, k)!.title}
                        run={() => n.go({ sf: 5, book, part: 2, kind: k })}
                      >
                        {k === "summary" ? "Synthèse" : "Fiche de rappel"}
                      </Row>
                    ),
                )}
                {get(e, "sheet", 1) && (
                  <Row
                    id="produced-word-sheet"
                    icon="stack"
                    desc={get(e, "sheet", 1)!.title}
                    run={() => n.go({ sf: 5, book, part: 1, kind: "sheet" })}
                  >
                    Fiche bilingue
                  </Row>
                )}
                {get(e, "term") && (
                  <Row
                    id="produced-term"
                    icon="lang"
                    desc="Vocabulaire de la séance"
                    run={() => n.go({ sf: 8, book })}
                  >
                    <Arabic>{get(e, "term")!.title}</Arabic>
                  </Row>
                )}
              </Group>
            </div>
            <aside>
              <Group title="Étudier">
                {e.current !== e.version ? (
                  <Meta>
                    Édition antérieure · bilan conservé. Choisissez la nouvelle
                    version pour vous exercer.
                  </Meta>
                ) : app ? (
                  <>
                    <Meta>
                      {pending
                        ? "Une réponse est en cours."
                        : (suggestion?.reason ??
                          "Aucune révision recommandée pour le moment.")}
                    </Meta>
                    <Button id="produced-begin" cls="primary" run={start}>
                      {pending ? "Reprendre" : "S’exercer"}
                    </Button>
                  </>
                ) : (
                  <Meta>Exercice non préparé.</Meta>
                )}
                {more}
              </Group>
              <Group title="Sources et limites">
                <Meta>
                  Source {e.id.source} r{e.id.revision} · correction fidèle puis
                  structuration. Référence non précisée. La formule rapportée ne
                  reçoit aucune attribution nouvelle.
                </Meta>
                <Meta>
                  Preuve extérieure non établie. Les contrôles fictifs ne
                  certifient aucune source religieuse.
                </Meta>
              </Group>
              {!m.offline && (
                <Button
                  icon="down"
                  id="prepare-produced"
                  run={() => {
                    try {
                      const d = disk()!;
                      pin(
                        m,
                        [
                          ...d.pins,
                          ...e.items.map((x) => ref(e, x.kind, x.part)),
                        ],
                        d.auto,
                      );
                      status("Séance préparée sur cet appareil.");
                    } catch {
                      status("Copie interrompue.");
                    }
                  }}
                >
                  Préparer hors connexion
                </Button>
              )}
            </aside>
          </div>
        </>
      );
    if (sf === 21 || sf === 19)
      return (
        <>
          <div className="cap">
            {e.title} · v{e.version}
          </div>
          <h1>Historique</h1>
          <Meta>
            Application bornée · jusqu’au {day} UTC ·{" "}
            {obs.filter((x) => x.method === "rule").length} évaluations par
            règle sur {obs.length} observations. Aucun transfert entre versions.
          </Meta>
          {!obs.length && <Meta>Aucune observation pour cette édition.</Meta>}
          {obs.map((x) => (
            <Row
              key={x.attempt}
              id={"seen-" + x.attempt}
              icon="time"
              desc={
                x.day +
                " · " +
                (x.local ? "En attente" : "Confirmée localement") +
                (x.aided ? " · avec aide" : "") +
                (x.repeat ? " · exposition récente" : "")
              }
              run={() => n.go({ sf: 18, book, trial: x.attempt })}
            >
              {x.result === "correct"
                ? "Réponse conforme"
                : x.result === "incorrect"
                  ? "À reprendre"
                  : "Sans verdict"}
            </Row>
          ))}
          <Meta>{suggestion?.reason ?? "Aucune nouvelle recommandation."}</Meta>
          {app && e.current === e.version && (
            <Button id="another" run={start}>
              Réviser ce calcul
            </Button>
          )}
        </>
      );
    if (!app || !events.length) return <Meta>Activité indisponible.</Meta>;
    const result = obs.find((x) => x.attempt === trial);
    const submitted = events.find((x) => x.cmd.action === "submit");
    if (complete(events))
      return (
        <>
          <div className="cap">Application IA fictive · v{app.version}</div>
          <h1>
            {result?.result === "correct"
              ? "Réponse conforme"
              : result?.result === "incorrect"
                ? "Calcul à reprendre"
                : "Comparer sans verdict"}
          </h1>
          {submitted && (
            <blockquote dir="auto">{submitted.cmd.value}</blockquote>
          )}
          <div className="answer">
            <h2>{app.variants[0]}</h2>
            <p>{app.explanation}</p>
            <Meta>{app.criteria.join(" · ")}</Meta>
          </div>
          <Meta>
            {result?.local
              ? "Observation locale en attente"
              : "Observation confirmée localement"}{" "}
            · Analyse Claude et réécriture du carnet indisponibles.
          </Meta>
          <Button id="return-area" run={() => read()}>
            Revenir au calcul
          </Button>
          {more}
        </>
      );
    if (e.current !== e.version)
      return (
        <>
          <h1>Version remplacée</h1>
          <Meta>
            Votre saisie reste liée à la version précédente. Aucun résultat
            reporté.
          </Meta>
          {more}
        </>
      );
    return (
      <div className="practice">
        <div className="cap">Application · FE-08</div>
        <h1>{app.prompt}</h1>
        <Meta>Exemple IA fictif · hors enseignement du professeur</Meta>
        {submitted ? (
          <Button
            id="complete-grade"
            run={() => void write(trial, [["correct"]], 18)}
          >
            Terminer la comparaison
          </Button>
        ) : (
          <>
            <label>
              Réponse avec unité
              <input
                id="produced-response"
                maxLength={120}
                dir="auto"
                value={answer}
                onChange={(ev) => {
                  set(ev.target.value);
                  try {
                    localStorage.setItem(key, ev.target.value);
                  } catch {
                    status("Brouillon non conservé.");
                  }
                }}
              />
            </label>
            {events.some((x) => x.cmd.action === "hint") ? (
              <Meta>{app.hint}</Meta>
            ) : (
              <Button
                id="hint-product"
                run={() => void write(trial, [["hint"]], 17)}
              >
                Un indice
              </Button>
            )}
            <div className="actions">
              <Button
                cls="primary"
                id="answer-product"
                run={() =>
                  answer.trim()
                    ? void write(trial, [["submit", answer], ["correct"]], 18)
                    : status("Indiquez une réponse.")
                }
              >
                Vérifier
              </Button>
              <Button
                id="reveal-product"
                run={() => void write(trial, [["reveal"]], 18)}
              >
                Comparer
              </Button>
            </div>
          </>
        )}
      </div>
    );
  }
  return (
    <div className="workshop delivered">
      <Back run={n.back} />
      <div role="status">{note}</div>
      {body()}
    </div>
  );
}
