import { useRef, useState, useEffect } from "react";
import { bookId, check, get, ref } from "./corpus";
import { Back, Button, Cover, Group, Meta, Notice, Row } from "./ui";
import {
  geometry,
  parts,
  practice,
  type Lane,
  type Unit,
  type Exercise,
  type Bound,
} from "./learning";
import {
  observations,
  groups,
  complete,
  plan,
  type Observation,
} from "./pedagogy";
import { enqueue, storageKey, visible, pin, disk } from "./store";
import { qualify } from "./permission";
import { Figures } from "./Visual";
import type { Study } from "./study";

const families: Record<string, string> = {
  "FE-01": "Rappel libre",
  "FE-02": "Vocabulaire",
  "FE-03": "Texte à compléter",
  "FE-04": "Choix",
  "FE-05": "Classement",
  "FE-06": "Schéma à compléter",
  "FE-07": "Reformulation",
  "FE-08": "Application",
};
const units: Unit[] = ["rectangle", "aire", "lexique", "arbre"];
const labels: Record<string, string> = {
  mot: "Nommer la figure",
  calcul: "Règle de calcul",
  triangle: "Classement du triangle",
  unité: "Unité de surface",
  ordre: "Étapes du calcul",
  branche: "Branches des formes",
  application: "Calcul sur un exemple",
};
const self: Record<string, string> = {
  matched: "Retrouvé",
  partial: "En partie",
  different: "À revoir",
  uncertain: "Je ne sais pas",
};
const intent: Record<string, string> = {
  discovery: "Découverte",
  reinforce: "Renforcement",
  consolidate: "Consolidation",
};
const names: Record<string, string> = {
  recognition: "Reconnaissance",
  ordering: "Ordre des étapes",
  recall: "Rappel écrit",
  revealed: "Révélation",
  consultation: "Consultation",
  application: "Application bornée",
  relation: "Relation",
  open: "Réponse libre",
};
const outcomes: Record<string, string> = {
  correct: "Réponse conforme",
  incorrect: "Réponse à reprendre",
  not_evaluated: "Comparaison sans note",
  unlisted_or_ambiguous: "Variante non prévue · sans verdict",
};
function summary(o: Observation) {
  return [
    names[o.kind],
    o.result
      ? outcomes[o.result]
      : !["consultation", "revealed"].includes(o.kind)
        ? "Comparaison à terminer"
        : null,
    o.aided ? "avec indice" : null,
    o.repeat ? "déjà exposé aujourd’hui" : null,
    o.selfReport ? "déclaré · " + self[o.selfReport] : null,
    o.hard ? "difficulté signalée" : null,
  ]
    .filter(Boolean)
    .join(" · ");
}
type Action = [string, string?];
function model(s: Study) {
  const w = s.model.lab,
    map = groups(s.entries, w),
    obs = observations(map, w, new Set(s.model.entries.map((e) => e.op)));
  const disputed = new Set(
    s.entries
      .filter(
        (e) =>
          e.value.kind === "practice" && practice(e).cmd.action === "dispute",
      )
      .map((e) => practice(e).cmd.item),
  );
  const items = Object.entries(w.items)
    .filter(([id]) => !disputed.has(id))
    .sort((a, b) => a[1].family.localeCompare(b[1].family));
  const ongoing = [...map.values()].filter((l) => !complete(l));
  return { w, map, obs, items, ongoing };
}
export function Entrance({ s, home = false }: { s: Study; home?: boolean }) {
  const e = geometry(s.model.data);
  if (!e) return null;
  const { ongoing, obs, items } = model(s);
  const p = plan(
    { ...s.model.lab, items: Object.fromEntries(items) },
    obs,
    ongoing.map((l) => l[0].cmd.item),
  );
  return (
    <Group title={home ? "Étudier pas à pas" : "Atelier de géométrie"}>
      <Row
        id="atelier"
        icon="tree"
        desc={
          ongoing.length
            ? "Reprendre · " + ongoing.length + " en cours"
            : "Cours bilingue · Schémas et exercices"
        }
        run={() => s.nav.go({ sf: 4, book: bookId(e) })}
      >
        {e.title}
      </Row>
      <Row
        id="mixed"
        icon="cards"
        desc={
          p.picks[0]
            ? intent[p.picks[0].intention] + " · " + p.picks[0].reason
            : "Sélection libre"
        }
        run={() => s.nav.go({ sf: 16, workshop: true, book: bookId(e) })}
      >
        Ma séance mixte
      </Row>
      <Row
        id="progress"
        icon="stack"
        desc="Connaissances et historique"
        run={() => s.nav.go({ sf: 20, book: bookId(e) })}
      >
        Ma progression
      </Row>
    </Group>
  );
}

export function Workshop({ s }: { s: Study }) {
  const { w, map, obs, items, ongoing } = model(s);
  const e = geometry(s.model.data)!,
    n = s.nav,
    p = n.page;
  const [target, select] = useState(p.scope ?? ""),
    [days, period] = useState(0);
  const [capacity, volume] = useState(Number(p.q) || 3);
  const busy = useRef(false),
    [note, status] = useState("");
  const guideKey =
    storageKey(s.model.data) + "." + w.epoch + ".guide." + w.edition;
  const last = units.find(
    (u) =>
      localStorage.getItem(guideKey) === u && e && get(e, "course", parts[u]),
  );
  const unit = p.unit;
  useEffect(() => {
    if (p.sf === 15 && unit && e && get(e, "course", parts[unit])) {
      try {
        localStorage.setItem(guideKey, unit);
      } catch {
        status("La position de lecture ne pourra pas être mémorisée.");
      }
    }
  }, [guideKey, unit, e, p.sf]);
  const trial = p.trial ?? "",
    exercise = p.exercise ?? "",
    events = map.get(trial) ?? [];
  const getItem = (k: string) => items.find(([id]) => id === k)?.[1];
  const item = getItem(exercise);
  const selected = plan(
    { ...w, items: Object.fromEntries(items) },
    obs,
    ongoing.map((l) => l[0].cmd.item),
    capacity,
    3,
    target,
  );
  // A local reading position, never a second journal or a grant. Only item
  // fingerprints, proposed intentions and preallocated attempt ids survive.
  const pathKey = guideKey + ".review";
  type Step = { item: string; attempt: string; intention: string };
  function savedPath(): Step[] {
    try {
      const steps: Step[] = JSON.parse(localStorage.getItem(pathKey) ?? "[]");
      if (!Array.isArray(steps) || steps.length > 5) return [];
      return steps.filter(
        (x) =>
          x &&
          typeof x.attempt === "string" &&
          /^[a-f0-9-]{36}$/.test(x.attempt) &&
          getItem(x.item) &&
          Object.hasOwn(intent, x.intention) &&
          (map.get(x.attempt) ?? []).every(
            (b) => b.cmd.item === x.item && b.cmd.lane === "review",
          ),
      );
    } catch {
      return [];
    }
  }
  const itinerary = savedPath();
  const remaining = itinerary.filter(
    (x) => !complete(map.get(x.attempt) ?? []),
  );
  const following =
    remaining.find(
      (x) =>
        map.has(x.attempt) &&
        map.get(x.attempt)?.at(-1)?.cmd.action !== "defer",
    ) ??
    remaining.find((x) => !map.has(x.attempt)) ??
    remaining[0];
  function follow(x: Step) {
    const l = map.get(x.attempt);
    if (l) return resume(l);
    return void act(x.item, x.attempt, "review", [["start"]], () =>
      visit(x.item, x.attempt, 17, "review"),
    );
  }
  function launch() {
    const steps = selected.picks.map(({ item, intention }) => ({
      item,
      intention,
      attempt: crypto.randomUUID(),
    }));
    try {
      localStorage.setItem(pathKey, JSON.stringify(steps));
    } catch {
      return status("Espace insuffisant pour conserver la sélection.");
    }
    follow(steps[0]);
  }
  const continuePath = following && (
    <Row
      id="continue-path"
      icon="cards"
      desc={
        intent[following.intention] +
        " · " +
        labels[getItem(following.item)!.knowledge]
      }
      run={() => follow(following)}
    >
      Continuer la sélection · {itinerary.length - remaining.length} sur{" "}
      {itinerary.length}
    </Row>
  );
  const draftKey =
    storageKey(s.model.data) +
    "." +
    w.epoch +
    ".answer." +
    exercise +
    "." +
    trial;
  const [answer, set] = useState(
    () =>
      localStorage.getItem(draftKey) ??
      events.findLast((x) => x.cmd.action === "draft")?.cmd.value ??
      "",
  );
  function change(v: string) {
    set(v);
    try {
      localStorage.setItem(draftKey, v);
    } catch {
      status("Stockage indisponible. Gardez cette fenêtre ouverte.");
    }
  }
  if (!e)
    return (
      <Notice title="Atelier indisponible">
        Vérifiez vos copies et vos droits.
      </Notice>
    );
  const book = bookId(e);
  const nav = (sf: 4 | 15 | 16 | 19 | 20 | 21, unit?: Unit, scope?: string) =>
    n.go({ sf, unit, scope, book, workshop: true });
  function passage(u: Unit) {
    n.go({ sf: 5, book, kind: "course", part: parts[u] });
  }
  function visit(key: string, attempt: string, sf: 17 | 18, lane: Lane) {
    n.go(
      { sf, book, exercise: key, trial: attempt, lane },
      sf === 17 ? "M09" : "M10",
    );
  }
  async function act(
    key: string,
    id: string,
    lane: Lane,
    actions: Action[],
    next?: () => void,
  ) {
    if (busy.current) return;
    busy.current = true;
    try {
      const i = getItem(key);
      check(i);
      await qualify(s.model, "exercise", key);
      const entries = visible(s.model);
      const prior = groups(entries, w).get(id) ?? [];
      check(
        prior.length === (map.get(id)?.length ?? 0) &&
          prior.every((x) => x.cmd.item === key && x.cmd.lane === lane),
      );
      let order = Math.max(
        Date.now(),
        ...entries
          .filter((x) => x.value.kind === "practice")
          .map((x) => practice(x).order + 1),
      );
      const part = parts[i.block];
      for (const [action, value] of actions) {
        const operation = crypto.randomUUID();
        const b: Bound = {
          cmd: {
            schema: "ilm.practice/1",
            operation,
            attempt: id,
            lane,
            item: key,
            expected: prior.length,
            action,
            value: value ?? null,
          },
          previous: prior.at(-1)?.cmd.operation ?? null,
          day: w.day,
          epoch: w.epoch,
          order: order++,
        };
        enqueue(
          s.model,
          {
            kind: "practice",
            text: JSON.stringify(b),
            anchor: ref(e, "course", part),
            quote: get(e, "course", part)!.body[0],
          },
          undefined,
          false,
          "pc-" + operation,
          operation,
        );
        prior.push(b);
      }
      if (actions.some(([a]) => ["correct", "reveal"].includes(a)))
        localStorage.removeItem(draftKey);
      s.refresh();
      status("");
      next?.();
    } catch {
      s.refresh();
      status(
        "Action interrompue. Vérifiez la connexion, la version ou le stockage. La saisie reste locale.",
      );
    } finally {
      busy.current = false;
    }
  }
  function begin(key: string, lane: Lane) {
    const previous = ongoing.find(
      (l) => l[0].cmd.item === key && l[0].cmd.lane === lane,
    );
    if (previous) return resume(previous);
    const id = crypto.randomUUID();
    void act(key, id, lane, [["start"]], () => visit(key, id, 17, lane));
  }
  function resume(l: Bound[]) {
    const { item, attempt, lane } = l[0].cmd;
    void act(
      item,
      attempt,
      lane,
      l.at(-1)?.cmd.action === "defer" ? [["resume"]] : [],
      () => visit(item, attempt, 17, lane),
    );
  }
  const resumeList = ongoing.length > 0 && (
    <Group title="Reprendre">
      {ongoing.map((l) => {
        const { item, attempt, lane } = l[0].cmd;
        return (
          <Row
            key={attempt}
            id={"continue-" + attempt}
            icon="time"
            desc={
              lane === "guide"
                ? "Étude guidée"
                : lane === "free"
                  ? "Libre"
                  : "Séance mixte"
            }
            run={() => resume(l)}
          >
            {families[w.items[item].family]} · {labels[w.items[item].knowledge]}
          </Row>
        );
      })}
    </Group>
  );
  function activity(key: string, i: Exercise, lane: Lane) {
    return (
      <Row
        key={key}
        id={"exercise-" + i.family}
        icon={i.mode === "relation" ? "tree" : "cards"}
        desc={
          labels[i.knowledge] +
          " · " +
          (i.mode === "recognition"
            ? "Reconnaissance"
            : i.mode === "open"
              ? "Comparer librement"
              : i.origin === "ai_application"
                ? "Exemple IA fictif"
                : "Exercice préparé")
        }
        run={() => begin(key, lane)}
      >
        {families[i.family]}
      </Row>
    );
  }
  function controls() {
    return (
      <div className="actions">
        <Button id="guided" icon="stack" run={() => nav(15)}>
          Étude guidée
        </Button>
        <Button id="mix" icon="cards" run={() => nav(16)}>
          Séance mixte
        </Button>
        <Button id="track" icon="time" run={() => nav(20)}>
          Progression
        </Button>
        <Button id="log" icon="list" run={() => nav(21)}>
          Historique
        </Button>
      </div>
    );
  }
  function body() {
    if (p.sf === 4 || (p.sf === 15 && !unit))
      return (
        <>
          <div className="opening">
            <div>
              <div className="cap">Géométrie · Atelier bilingue · v3</div>
              <h1>{p.sf === 4 ? e.title : "Étude guidée"}</h1>
            </div>
            <Cover num={4} />
          </div>
          {p.sf === 4 && (
            <div className="feature">
              <Cover num={0} />
              <div>
                <div className="cap">Premiers pas</div>
                <h2>De la forme au calcul</h2>
                <Meta>
                  Lire à votre rythme ou avancer par blocs, avec des exercices
                  au choix.
                </Meta>
                <Button id="guide" cls="primary" run={() => nav(15)}>
                  Étudier par blocs
                </Button>
              </div>
            </div>
          )}
          {resumeList}
          {last && (
            <Row
              id="resume-guide"
              icon="book"
              desc="Dernier bloc consulté"
              run={() => nav(15, last)}
            >
              Reprendre · {get(e, "course", parts[last])!.title}
            </Row>
          )}
          {controls()}
          <div className="pair">
            <div>
              <Group
                title={p.sf === 4 ? "Passages du cours" : "Choisir un bloc"}
              >
                {units.map((u) => {
                  const r = get(e, "course", parts[u]);
                  return r ? (
                    <Row
                      key={u}
                      id={"block-" + u}
                      icon="book"
                      desc={
                        p.sf === 4
                          ? "Partie " + r.part + " · Texte du cours"
                          : u === "rectangle"
                            ? "Observer les relations"
                            : items.filter(([, i]) => i.block === u).length +
                              " activités proposées"
                      }
                      run={() => (p.sf === 4 ? passage(u) : nav(15, u))}
                    >
                      {r.title}
                    </Row>
                  ) : null;
                })}
              </Group>
              {e.items.length < 8 && (
                <Notice title="Séance partielle">
                  Seuls les passages disponibles ici et leurs dérivés
                  admissibles sont proposés.
                </Notice>
              )}
            </div>
            <aside>{w.graphics.length > 0 && <Figures s={s} />}</aside>
          </div>
          {!s.model.offline && (
            <Button
              id="prepare-all"
              icon="down"
              run={() => {
                try {
                  const d = disk()!;
                  pin(
                    s.model,
                    [...d.pins, ...e.items.map((r) => ref(e, r.kind, r.part))],
                    d.auto,
                  );
                  status("Atelier préparé sur cet appareil.");
                  s.refresh();
                } catch {
                  status("Espace local insuffisant.");
                }
              }}
            >
              Préparer l’atelier hors ligne
            </Button>
          )}
          <Button
            id="manage"
            icon="stack"
            run={() => n.go({ sf: 22, module: "formes" })}
          >
            Gérer les copies
          </Button>
        </>
      );
    if (p.sf === 15 && unit) {
      const r = get(e, "course", parts[unit]);
      if (!r) return <Meta>Bloc indisponible.</Meta>;
      const tasks = items.filter(([, i]) => i.block === unit);
      const t = tasks[0];
      const next = units
        .slice(parts[unit])
        .find((u) => get(e, "course", parts[u]));
      return (
        <>
          <div className="title">
            <div className="cap">Étude guidée · Bloc {r.part} sur 4</div>
            <h1>{r.title}</h1>
          </div>
          <div className="answer">
            <div className="cap">Enseignement fictif · v3</div>
            <p className="lead" dir="auto">
              {r.body[0]}
            </p>
          </div>
          <div className="actions">
            <Button id="passage" icon="book" run={() => passage(unit)}>
              Lire le passage
            </Button>
            {t && (
              <Button
                id="consult"
                icon="tick"
                run={() =>
                  void act(t[0], crypto.randomUUID(), "guide", [["read"]], () =>
                    status("Consultation enregistrée, sans évaluation."),
                  )
                }
              >
                Marquer comme lu
              </Button>
            )}
          </div>
          {tasks.length > 0 && (
            <Group title="S’exercer librement">
              {tasks.map(([key, i]) => activity(key, i, "guide"))}
            </Group>
          )}
          {unit === "rectangle" && w.graphics.length > 0 && <Figures s={s} />}
          {next ? (
            <Button id="next-block" cls="primary" run={() => nav(15, next)}>
              Bloc suivant
            </Button>
          ) : (
            <Button id="end-block" cls="primary" run={() => nav(19)}>
              Voir le bilan
            </Button>
          )}
          {controls()}
        </>
      );
    }
    if (p.sf === 16) {
      const first = selected.picks[0];
      return (
        <>
          <div className="title">
            <div className="cap">Atelier · Révisions</div>
            <h1>Ma séance mixte</h1>
          </div>
          {resumeList}
          {continuePath}
          <Meta>
            {selected.partial ? "Atelier partiel" : "Atelier complet"} · état du{" "}
            {w.day} ·{" "}
            {s.model.offline ? "copie hors connexion" : "propositions locales"}
          </Meta>
          <label>
            Connaissance
            <select
              id="target"
              value={target}
              onChange={(ev) => {
                select(ev.target.value);
                n.query(String(capacity), ev.target.value);
              }}
            >
              <option value="">Toutes les connaissances</option>
              {[...new Set(items.map(([, i]) => i.knowledge))].map((k) => (
                <option key={k} value={k}>
                  {labels[k]}
                </option>
              ))}
            </select>
          </label>
          <div className="actions">
            {[1, 3, 5].map((k) => (
              <button
                type="button"
                className="link"
                id={"volume" + k}
                aria-pressed={k === capacity}
                key={k}
                onClick={() => {
                  volume(k);
                  n.query(String(k), target);
                }}
              >
                Jusqu’à {k}
              </button>
            ))}
          </div>
          {first ? (
            <Group title="Propositions">
              {!following && (
                <Button cls="primary" id="start-path" run={launch}>
                  Commencer la sélection
                </Button>
              )}
              {selected.picks.map((x) => (
                <Row
                  key={x.item}
                  id={"pick-" + w.items[x.item].family}
                  icon="cards"
                  desc={intent[x.intention] + " · " + x.reason}
                  run={() => begin(x.item, "review")}
                >
                  {labels[x.knowledge]}
                </Row>
              ))}
            </Group>
          ) : (
            <Notice title="Aucune proposition pour ce périmètre">
              {items.length
                ? "Les exercices disponibles restent en accès libre."
                : "Aucun exercice admissible ici. Vérifiez vos copies et vos droits."}
            </Notice>
          )}
          <Meta>
            Essai local · alternance des intentions, consolidation après{" "}
            {selected.gap} jours. Vous pouvez reporter sans pénalité.
          </Meta>
          <Group title="Choisir librement">
            {items
              .filter(([, i]) => !target || i.knowledge === target)
              .map(([k, i]) => activity(k, i, "free"))}
          </Group>
          {controls()}
        </>
      );
    }
    if (p.sf === 20 || p.sf === 21 || p.sf === 19) {
      const since = new Date(
        Date.parse(w.day) - Math.max(0, days - 1) * 86400000,
      )
        .toISOString()
        .slice(0, 10);
      const rows = obs.filter(
        (o) =>
          (!days || o.day >= since) && (!p.scope || o.knowledge === p.scope),
      );
      const keys = [...new Set(items.map(([, i]) => i.knowledge))].filter(
        (k) => !p.scope || p.scope === k,
      );
      const evaluated = rows.filter((o) => o.method === "rule");
      const applications = evaluated.filter((o) => o.kind === "application");
      return (
        <>
          <div className="title">
            <div className="cap">Géométrie · Cours v3</div>
            <h1>
              {p.sf === 19
                ? "Bilan de l’atelier"
                : p.sf === 20
                  ? "Ma progression"
                  : "Historique"}
            </h1>
            <Meta>
              {p.scope
                ? labels[p.scope]
                : selected.partial
                  ? "Atelier partiel"
                  : "Atelier complet"}{" "}
              ·{" "}
              {days
                ? "Du " + since + " au " + w.day
                : "Depuis le début · au " + w.day}{" "}
              · UTC
            </Meta>
          </div>
          <div className="actions">
            {[
              [0, "Tout"],
              [1, "Aujourd’hui"],
              [7, "7 jours"],
            ].map(([d, title]) => (
              <button
                key={d}
                className="link"
                aria-pressed={days === d}
                onClick={() => period(Number(d))}
              >
                {title}
              </button>
            ))}
          </div>
          {!!keys.length && (
            <Notice
              title={
                new Set(evaluated.map((o) => o.knowledge)).size +
                " sur " +
                keys.length +
                (keys.length === 1
                  ? " connaissance évaluée par règle"
                  : " connaissances évaluées par règle")
              }
            >
              Observations · {rows.length} — consultations ·{" "}
              {rows.filter((o) => o.kind === "consultation").length}. La
              couverture ne mesure pas la maîtrise.
            </Notice>
          )}
          <Meta>
            {applications.length
              ? "Compréhension évaluée sur un calcul borné uniquement. Réponses conformes · " +
                applications.filter((o) => o.result === "correct").length +
                " sur " +
                applications.length +
                "."
              : "Aucune application évaluée sur cette période."}{" "}
            Reformulations sans verdict automatique.
          </Meta>
          {w.suspended > 0 && (
            <Meta>
              Historique partiel · tentatives protégées hors de cette vue ·{" "}
              {w.suspended}.
            </Meta>
          )}
          {p.sf === 21 ? (
            <Group title="Détail des observations">
              {!rows.length && (
                <Meta>Aucune observation visible pour cette période.</Meta>
              )}
              {rows
                .slice()
                .reverse()
                .map((o) => (
                  <Row
                    key={o.attempt}
                    id={"observation-" + o.attempt}
                    icon="time"
                    desc={
                      o.day +
                      " · " +
                      (o.local ? "Local · en attente" : "Confirmé localement") +
                      " · " +
                      summary(o)
                    }
                    run={() =>
                      o.kind === "consultation"
                        ? passage(w.items[o.item].block)
                        : visit(
                            o.item,
                            o.attempt,
                            18,
                            map.get(o.attempt)![0].cmd.lane,
                          )
                    }
                  >
                    {labels[o.knowledge]} · {families[w.items[o.item].family]} v
                    {w.items[o.item].version}
                  </Row>
                ))}
            </Group>
          ) : (
            <Group title="Par connaissance">
              {keys.map((k) => {
                const r = rows.filter((o) => o.knowledge === k);
                return (
                  <Row
                    key={k}
                    id={"knowledge-" + k}
                    icon="stack"
                    desc={
                      r.length
                        ? summary(r.at(-1)!) +
                          " · " +
                          "Observations · " +
                          r.length +
                          (r.some((o) => o.local)
                            ? " · en attente"
                            : " · confirmé")
                        : "Aucune observation"
                    }
                    run={() => nav(21, undefined, k)}
                  >
                    {labels[k]}
                  </Row>
                );
              })}
            </Group>
          )}
          {p.sf === 19 &&
            (continuePath ||
              (selected.picks[0] && (
                <Row
                  id="proposal"
                  icon="cards"
                  desc={
                    intent[selected.picks[0].intention] +
                    " · " +
                    selected.picks[0].reason
                  }
                  run={() => nav(16)}
                >
                  Suite proposée · {labels[selected.picks[0].knowledge]}
                </Row>
              )))}
          {p.scope && (
            <Button
              id="target-review"
              cls="primary"
              run={() => nav(16, undefined, p.scope)}
            >
              Réviser cette connaissance
            </Button>
          )}
          {controls()}
        </>
      );
    }
    if (!item || !events.length)
      return (
        <Notice title="Activité suspendue">
          La version ou son contexte ne permet plus de poursuivre.
        </Notice>
      );
    const i = item;
    const lane = p.lane!;
    const run = (actions: Action[], next?: () => void) =>
      void act(exercise, trial, lane, actions, next);
    const has = (a: string) => events.some((x) => x.cmd.action === a);
    const back = () =>
      nav(lane === "guide" ? 15 : 16, lane === "guide" ? i.block : undefined);
    const correct = () => visit(exercise, trial, 18, lane);
    if (events.at(-1)?.cmd.action === "defer")
      return (
        <Button id="resume-trial" cls="primary" run={() => resume(events)}>
          Reprendre
        </Button>
      );
    if (complete(events)) {
      if (p.sf === 17)
        return (
          <Button id="completed" cls="primary" run={correct}>
            Revoir le retour
          </Button>
        );
      const o = obs.find((x) => x.attempt === trial)!;
      return (
        <>
          <div className="title">
            <div className="cap">
              {families[i.family]} · v{i.version} ·{" "}
              {o.local ? "Sur cet appareil" : "Confirmé localement"}
            </div>
            <h1>{o.result ? outcomes[o.result] : "Comparer de mémoire"}</h1>
            <Meta>{summary(o)}</Meta>
          </div>
          {has("submit") && (
            <>
              <h2>Votre réponse</h2>
              <blockquote dir="auto">
                {events.find((b) => b.cmd.action === "submit")?.cmd.value}
              </blockquote>
            </>
          )}
          <div className="answer">
            <div className="cap">
              {i.origin === "ai_application"
                ? "Exemple IA fictif · hors enseignement"
                : "Référence de l’exercice"}
            </div>
            <p className="lead" dir="auto">
              {i.variants[0]}
            </p>
            <Meta>{i.explanation}</Meta>
          </div>
          <Group title="Critères">
            <p>{i.criteria.join(" · ")}</p>
          </Group>
          <Button id="source-course" icon="book" run={() => passage(i.block)}>
            Revenir au passage
          </Button>
          {i.mode === "open" && (
            <Meta>
              Analyse Claude indisponible. Votre réponse reste sur cet appareil
              en attendant une synchronisation locale explicite.
            </Meta>
          )}
          {!has("self") && (has("submit") || i.mode === "mental") && (
            <Group title="Votre appréciation">
              <div className="actions">
                {Object.entries(self).map(([k, v]) => (
                  <Button
                    id={"self-" + k}
                    key={k}
                    run={() => run([["self", k]])}
                  >
                    {v}
                  </Button>
                ))}
              </div>
            </Group>
          )}
          <div className="actions">
            {!o.hard && (
              <Button
                id="difficulty"
                icon="flag"
                run={() => run([["difficulty", "hard"]])}
              >
                Signaler une difficulté
              </Button>
            )}
            <Button id="dispute" run={() => run([["dispute"]], back)}>
              Contester et suspendre
            </Button>
          </div>
          {lane === "review" && continuePath}
          <Button id="finish" cls="primary" run={() => nav(19)}>
            Voir le bilan
          </Button>
          <Button id="pursue" run={back}>
            Poursuivre
          </Button>
        </>
      );
    }
    const submitted = has("submit");
    return (
      <>
        <div className="practice">
          <div className="cap">
            {families[i.family]} · {i.family}
          </div>
          {lane === "review" && itinerary.some((x) => x.attempt === trial) && (
            <Meta>
              Sélection · {itinerary.findIndex((x) => x.attempt === trial) + 1}{" "}
              sur {itinerary.length}
            </Meta>
          )}
          <h1>{i.prompt}</h1>
          <Meta>
            {i.origin === "ai_application"
              ? "Exemple IA fictif · non attribué au professeur"
              : "Dérivé du cours · Géométrie v3"}
          </Meta>
          {submitted ? (
            <Button id="retry-grade" run={() => run([["correct"]], correct)}>
              Terminer la comparaison
            </Button>
          ) : (
            <>
              <Response i={i} edges={w.edges} answer={answer} change={change} />
              {has("hint") ? (
                <Notice title="Indice">{i.hint}</Notice>
              ) : (
                <Button id="help" icon="lens" run={() => run([["hint"]])}>
                  Un indice
                </Button>
              )}
              <div className="actions">
                {i.mode !== "mental" && (
                  <Button
                    id="submit"
                    cls="primary"
                    run={() =>
                      answer.trim()
                        ? run([["submit", answer], ["correct"]], correct)
                        : status(
                            "Indiquez une réponse ou consultez la référence.",
                          )
                    }
                  >
                    Vérifier
                  </Button>
                )}
                <Button
                  id="show-answer"
                  cls={i.mode === "mental" ? "primary" : "link"}
                  run={() => run([["reveal"]], correct)}
                >
                  Voir la référence
                </Button>
                <Button
                  id="pause"
                  run={() =>
                    run(
                      answer.trim()
                        ? [["draft", answer], ["defer"]]
                        : [["defer"]],
                      back,
                    )
                  }
                >
                  Reporter
                </Button>
              </div>
            </>
          )}
        </div>
        <Button
          id="read-block"
          icon="book"
          run={() =>
            has("hint") || submitted
              ? passage(i.block)
              : run([["hint"]], () => passage(i.block))
          }
        >
          Consulter le cours avec aide
        </Button>
      </>
    );
  }
  return (
    <div className="workshop">
      <Back run={n.back} />
      <div role="status">{note}</div>
      {body()}
    </div>
  );
}
function Response({
  i,
  edges,
  answer,
  change,
}: {
  i: Exercise;
  edges: string[][];
  answer: string;
  change: (v: string) => void;
}) {
  if (i.mode === "mental")
    return <Meta>Formulez votre réponse avant de retourner la carte.</Meta>;
  if (i.mode === "recognition")
    return (
      <div className="answers">
        {["Disques", "Polygones"].map((x, j) => (
          <button
            id={"choice" + j}
            className="row"
            key={x}
            aria-pressed={answer === "AB"[j]}
            onClick={() => change("AB"[j])}
          >
            <b>
              {"AB"[j]} · {x}
            </b>
          </button>
        ))}
      </div>
    );
  if (i.mode === "ordering")
    return (
      <>
        <div className="answers">
          {["X", "Y", "P"].map((x, j) => (
            <button
              className="row"
              key={x}
              id={"order-" + x}
              aria-pressed={answer.includes(x)}
              onClick={() =>
                change(answer.includes(x) ? answer.replace(x, "") : answer + x)
              }
            >
              <b>
                {answer.includes(x) ? answer.indexOf(x) + 1 + " · " : ""}
                {
                  [
                    "Convertir la longueur",
                    "Convertir la largeur",
                    "Multiplier",
                  ][j]
                }
              </b>
            </button>
          ))}
        </div>
        <Meta>Ordre choisi · {answer || "À construire"}</Meta>
      </>
    );
  if (i.mode === "relation")
    return (
      <label>
        Branche manquante
        <div className="chain">
          {edges[0][0]} → {edges[0][1]}
          <br />
          {edges[1][0]} →{" "}
          <input
            id="response"
            dir="auto"
            value={answer}
            onChange={(e) => change(e.target.value)}
            maxLength={100}
          />{" "}
          → {edges[2][1]}
        </div>
      </label>
    );
  if (i.mode === "open")
    return (
      <label>
        Vos mots
        <textarea
          id="response"
          dir="auto"
          value={answer}
          onChange={(e) => change(e.target.value)}
          maxLength={1024}
        />
      </label>
    );
  return (
    <label>
      {i.mode === "application"
        ? "Calcul avec son unité"
        : i.family === "FE-02"
          ? "Arabe ou translittération"
          : "Mot ou notation"}
      <input
        id="response"
        dir="auto"
        value={answer}
        maxLength={256}
        onChange={(e) => change(e.target.value)}
      />
      {i.mode === "application" && (
        <span className="actions">
          {["×", " cm²"].map((x, j) => (
            <button
              key={x}
              className="link"
              id={"symbol" + j}
              onClick={() => change(answer + x)}
            >
              {x}
            </button>
          ))}
        </span>
      )}
    </label>
  );
}
