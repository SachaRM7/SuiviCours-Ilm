import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button, Group, Meta, Row, Notice } from "./ui";
import { Line } from "./Line";
import type { Book, Term } from "./Heritage";
type Event = {
  at: string;
  kind: "note" | "star" | "read" | "recall";
  value: string;
};
type Entry = { seq: number; time: number; op: string; event: Event };
type Study = { version: string; entries: Entry[] };
type Context = {
  entries: Entry[];
  ready: boolean;
  save: (event: Event) => Promise<boolean>;
};
const State = createContext<Context>({
  entries: [],
  ready: false,
  save: async () => false,
});
const url = "/api/study";
const headers = { "X-Ilm": "2", "Content-Type": "application/json" };
async function load(): Promise<Study> {
  const res = await fetch(url, {
    headers,
    cache: "no-store",
    redirect: "error",
  });
  if (!res.ok) throw Error();
  return res.json();
}
export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, set] = useState<Study>(),
    [busy, wait] = useState(false),
    [error, message] = useState("");
  const pending = useRef<{
    version: string;
    base: number;
    event: Event;
    op: string;
  } | null>(null);
  const lock = useRef(false);
  useEffect(() => {
    let mounted = true;
    load()
      .then((s) => {
        if (mounted) set(s);
      })
      .catch(() => {
        if (mounted)
          message("Journal indisponible. Rechargez la page pour réessayer.");
      });
    return () => {
      mounted = false;
    };
  }, []);
  async function save(event: Event) {
    if (!state || lock.current) return false;
    lock.current = true;
    wait(true);
    message("");
    try {
      const input = pending.current ?? {
        version: state.version,
        base: state.entries.length,
        event,
        op: crypto.randomUUID(),
      };
      pending.current = input;
      const res = await fetch(url, {
        headers,
        method: "POST",
        body: JSON.stringify(input),
        redirect: "error",
        cache: "no-store",
      });
      if (res.status === 409) {
        const current = await load();
        set(current);
        pending.current = null;
        message(
          "Le journal a changé. Vérifiez la dernière entrée avant de confirmer à nouveau.",
        );
        return false;
      }
      if (!res.ok) throw Error();
      const entry: Entry = await res.json();
      if (entry.op !== input.op || entry.seq !== input.base + 1) throw Error();
      pending.current = null;
      set({ ...state, entries: [...state.entries, entry] });
      return true;
    } catch {
      message(
        "Enregistrement non confirmé. Gardez cette page ouverte et réessayez.",
      );
      return false;
    } finally {
      wait(false);
      lock.current = false;
    }
  }
  return (
    <State.Provider
      value={{
        entries: state?.entries ?? [],
        ready: !!state && !busy && !pending.current,
        save,
      }}
    >
      {error && (
        <Notice title="Journal personnel">
          {error}
          {pending.current && (
            <Button
              id="archive-retry"
              run={() => void save(pending.current!.event)}
            >
              Réessayer
            </Button>
          )}
        </Notice>
      )}
      {busy && <Meta>Enregistrement…</Meta>}
      {children}
    </State.Provider>
  );
}
function latest(entries: Entry[], kind: Event["kind"]) {
  const result = new Map<string, Entry>();
  for (const e of entries) if (e.event.kind === kind) result.set(e.event.at, e);
  return result;
}
const go = (path: string) => {
  location.hash = "v1/" + path;
};
export function Mark({ at }: { at: string }) {
  const { entries, ready, save } = useContext(State);
  const [draft, write] = useState(""),
    [edit, toggle] = useState(false);
  const flag = (kind: "read" | "star") =>
    latest(entries, kind).get(at)?.event.value === "1";
  const notes = entries.filter(
    (e) => e.event.at === at && e.event.kind === "note",
  );
  return (
    <section className="marks">
      <div className="archive-actions">
        {(["read", "star"] as const).map((kind) => (
          <button
            key={kind}
            id={"archive-" + kind}
            aria-pressed={flag(kind)}
            disabled={!ready}
            onClick={() =>
              void save({ at, kind, value: flag(kind) ? "0" : "1" })
            }
          >
            {kind === "read"
              ? flag(kind)
                ? "Consulté ✓"
                : "Marquer consulté"
              : flag(kind)
                ? "Favori ★"
                : "Favori ☆"}
          </button>
        ))}
        <button
          id="archive-note"
          aria-expanded={edit}
          onClick={() => toggle(!edit)}
        >
          Annoter{notes.length ? " · " + notes.length : ""}
        </button>
      </div>
      {edit && (
        <>
          <textarea
            aria-label="Ma note"
            maxLength={3000}
            placeholder="Ma note sur ce support…"
            dir="auto"
            value={draft}
            onChange={(e) => write(e.target.value)}
          />
          <button
            className="primary"
            id="archive-save"
            disabled={!ready || !draft.trim()}
            onClick={async () => {
              if (await save({ at, kind: "note", value: draft.trim() })) {
                write("");
                toggle(false);
              }
            }}
          >
            Enregistrer
          </button>
        </>
      )}
      {notes.map((e) => (
        <div key={e.op} className="mine">
          <Meta>Ma note · {new Date(e.time).toLocaleDateString("fr-FR")}</Meta>
          <Line text={e.event.value} />
        </div>
      ))}
    </section>
  );
}
export function Notebook({ book, course }: { book: Book; course?: string }) {
  const { entries } = useContext(State);
  const events = entries.filter(
    (e) => !course || e.event.at.split("/")[0] === course,
  );
  const stars = [...latest(events, "star").values()].filter(
    (e) => e.event.value === "1",
  );
  const notes = events.filter((e) => e.event.kind === "note");
  const list = [...stars, ...notes].sort((a, b) => b.seq - a.seq);
  return (
    <Group title="Notes et favoris">
      {!list.length && (
        <Meta>Utilisez Annoter ou Favori pendant votre lecture.</Meta>
      )}
      {list.map(({ event, op, time }) => (
        <Row
          key={op}
          id={"memo-" + op}
          run={() => go(event.at)}
          desc={event.kind === "star" ? "Favori" : event.value}
        >
          {book.courses.find((x) => x.key === event.at.split("/")[0])?.name} ·{" "}
          {new Date(time).toLocaleDateString("fr-FR")}
        </Row>
      ))}
    </Group>
  );
}
export function Progress({ course }: { course?: string }) {
  const { entries } = useContext(State);
  const events = entries.filter(
    (e) => !course || e.event.at.split("/")[0] === course,
  );
  const read = [...latest(events, "read").values()].filter(
    (e) => e.event.value === "1",
  );
  const recalls = [...latest(events, "recall").values()];
  const recent = read.sort((a, b) => b.seq - a.seq)[0];
  return (
    <>
      <Meta>
        {read.length} consultations marquées · {recalls.length} mots travaillés
        · {recalls.filter((e) => e.event.value === "alone").length} rappelés
        sans aide
      </Meta>
      {recent && (
        <Button id="archive-resume" run={() => go(recent.event.at)}>
          Retrouver ma dernière lecture
        </Button>
      )}
    </>
  );
}
export function Review({
  words,
  course,
  book,
}: {
  words: Term[];
  course?: string;
  book: Book;
}) {
  const { entries, save, ready } = useContext(State);
  const [shown, reveal] = useState(""),
    [round, start] = useState(() => new Set<string>());
  const last = latest(entries, "recall");
  const cards = words.flatMap((w, i) => {
    const key =
      course ??
      [...w.courses].sort(
        (a, b) =>
          (last.get(b + "/word/" + i)?.seq ?? 0) -
          (last.get(a + "/word/" + i)?.seq ?? 0),
      )[0];
    if (!key || !w.courses.includes(key)) return [];
    const at = key + "/word/" + i;
    return [{ w, at, prev: last.get(at), key }];
  });
  const order = (e?: Entry) => (!e ? 1 : e.event.value === "alone" ? 2 : 0);
  const next = cards
    .filter((x) => !round.has(x.at))
    .sort(
      (a, b) =>
        order(a.prev) - order(b.prev) ||
        (a.prev?.seq ?? 0) - (b.prev?.seq ?? 0),
    )[0];
  return (
    <>
      <div className="cap">Rappel actif · Autoévaluation</div>
      <h1>Réviser les mots</h1>
      <Progress course={course} />
      {!next ? (
        <Notice
          title={
            cards.length ? "Série terminée" : "Aucun mot lié à cette séance"
          }
        >
          {cards.length ? (
            <Button id="review-restart" run={() => start(new Set())}>
              Recommencer
            </Button>
          ) : (
            "Les supports restent consultables."
          )}
        </Notice>
      ) : (
        <div className="feature">
          <div>
            <Meta>
              {round.size + 1} / {cards.length} ·{" "}
              {book.courses.find((x) => x.key === next.key)?.name}
            </Meta>
            <h2 lang="ar" dir="rtl">
              {next.w.arabe}
            </h2>
            {shown === next.at ? (
              <>
                <p>{next.w.translitteration}</p>
                <p>
                  <Line text={next.w.glose} />
                </p>
                {next.w.gloseAlternatives?.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
                <div className="archive-actions">
                  {(["again", "partial", "alone"] as const).map((value, i) => (
                    <button
                      id={"recall-" + value}
                      disabled={!ready}
                      key={value}
                      onClick={async () => {
                        if (
                          await save({ kind: "recall", at: next.at, value })
                        ) {
                          start(new Set([...round, next.at]));
                          reveal("");
                        }
                      }}
                    >
                      {["À revoir", "Avec aide", "Sans aide"][i]}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p>Retrouvez le sens avant de le révéler.</p>
                <Button
                  id="recall-reveal"
                  cls="primary"
                  run={() => reveal(next.at)}
                >
                  Voir le sens
                </Button>
              </>
            )}
          </div>
        </div>
      )}
      <Meta>
        Les réponses proviennent du lexique d’origine. Ce rappel ne mesure pas
        la compréhension du cours.
      </Meta>
    </>
  );
}

// A guided pass only links existing material. No generated question, answer or score.
export function Pathway({
  steps,
  current,
}: {
  steps: { at: string; title: string }[];
  current?: string;
}) {
  const { entries, ready, save } = useContext(State);
  const read = latest(entries, "read");
  const seen = (at: string) => read.get(at)?.event.value === "1";
  const todo = steps.filter((x) => !seen(x.at));
  if (!steps.length) return null;
  if (!current)
    return (
      <Row
        id="study-begin"
        icon="book"
        desc={
          String(steps.length - todo.length) +
          " / " +
          steps.length +
          " supports consultés · " +
          (todo[0] ?? steps[0]).title
        }
        run={() => go((todo[0] ?? steps[0]).at)}
      >
        {!todo.length
          ? "Relire la séance"
          : todo.length === steps.length
            ? "Étudier la séance"
            : "Poursuivre l’étude"}
      </Row>
    );
  const next = todo.find((x) => x.at !== current);
  return (
    <section className="marks">
      <h2>Faire le point</h2>
      <p>
        Sans regarder le support, reformulez l’idée centrale et ses limites.
        Vérifiez votre réponse dans le texte avant de poursuivre.
      </p>
      <button
        className="primary"
        id="study-next"
        disabled={!ready}
        onClick={async () => {
          if (
            seen(current) ||
            (await save({ at: current, kind: "read", value: "1" }))
          )
            go(next?.at ?? current.split("/")[0] + "/review");
        }}
      >
        {seen(current) ? "" : "Marquer consulté et "}
        {next ? "ouvrir · " + next.title : "réviser le lexique"}
      </button>
    </section>
  );
}
