import { Provider } from "./Provider";
import { Manual, AddButton } from "./Manual";
import { Heritage } from "./Heritage";
import { Line } from "./Line";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Spaces, ModuleList, Panorama } from "./Atlas";

import {
  journal,
  shelf,
  sections,
  type Section,
  type Session,
  type Item,
  type Event,
  type Entry,
} from "./shelf";
import { useNavigation, type Space } from "./navigation";
import {
  Back,
  Button,
  Cover,
  Dialog,
  Group,
  Icon,
  Meta,
  Notice,
  Row,
  Tool,
} from "./ui";
import "./atlas/roles.css";
import "./atlas/foundation.css";
import "./local.css";
import "./private.css";
import "./online.css";
import "./manual.css";

const root = createRoot(document.getElementById("app")!);
const secHeaders = { "X-Ilm": "2" };
const tidy = (t: string) =>
  t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const ratings: Record<string, string> = {
  requested: "À transmettre",
  processing: "Analyse en cours",
  cancelled: "Demande retirée",
  expired: "Demande expirée",
  review: "Analyse à vérifier",
  unconfirmed: "Envoi incertain",
  seen: "Exemple consulté",
  written: "Réponse non évaluée",
  compris: "Compris sur cet essai",
  partiel: "À préciser",
  confusion: "À retravailler",
  indéterminé: "À éclaircir",
  alone: "Retrouvé seul",
  partial: "En partie",
  again: "À revoir",
};
function locked() {
  root.render(
    <main>
      <h1>Bibliothèque privée</h1>
      <p>
        Une connexion active à votre compte est nécessaire pour lire et
        enregistrer.
      </p>
      <Button id="again" run={() => location.reload()}>
        Rouvrir Ilm
      </Button>
    </main>,
  );
}
async function load(version?: string): Promise<Session> {
  const r = await fetch("/api/session", {
    cache: "no-store",
    headers: version ? { ...secHeaders, "X-Ilm-Edition": version } : secHeaders,
    redirect: "error",
  });
  if (!r.ok) throw Error();
  const d: Session = await r.json();
  const raw = new TextEncoder().encode(
    d.book.blocks.map((b) => b.text).join(""),
  );
  const digest = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", raw)),
    (x) => x.toString(16).padStart(2, "0"),
  ).join("");
  if (
    (version && d.version !== version) ||
    !d.catalog.some((x) => x.version === d.version) ||
    !navigator.onLine ||
    digest !== d.book.sha
  )
    throw Error();
  return d;
}
window.addEventListener("offline", locked);
window.addEventListener("pagehide", () => {
  document.body.hidden = true;
  locked();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
function mount(session: Session, opened = false) {
  root.render(<App key={session.version} session={session} opened={opened} />);
}
export function App({
  session,
  opened,
}: {
  session: Session;
  opened: boolean;
}) {
  const [route, move] = useState(location.hash);
  useEffect(() => {
    function sync() {
      move(location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const settings = route === "#opus";
  const [connected, change] = useState(!!session.tutor);
  const manual = route === "#add";
  const archived = route.startsWith("#v1/");
  const leave = () => {
    if (archived || manual || settings) {
      window.history.replaceState(null, "", location.pathname);
      move("");
    }
  };
  const number =
    1 + session.catalog.findIndex((x) => x.version === session.version);
  const automatic = number > 1;
  const select = async (version: string) => {
    if (version === session.version) {
      openSession();
      return;
    }
    if (!(await queue.current)) return;
    try {
      const data = await load(version);
      if (navigator.onLine && (await queue.current)) mount(data, true);
    } catch {
      warn("Séance indisponible. Réessayez en ligne.");
    }
  };
  const n = useNavigation({ sf: opened ? 2 : 1 }, false, null);
  const { sf, anchor } = n.page;
  const {
    items,
    catalog,
    book: b,
    of,
    id,
  } = useMemo(() => shelf(session), [session]);
  const [entries, apply] = useState(session.entries),
    current = useRef(session.entries);
  const [warning, warn] = useState(""),
    [busy, setBusy] = useState(false),
    [size, setSize] = useState(21);
  const queue = useRef(Promise.resolve(true));
  const [panel, show] = useState<"info" | "edit" | null>(null),
    [draft, setDraft] = useState("");
  const [query, search] = useState("");
  const { notes, stars, read, history, latest, position } = useMemo(
    () => journal(entries),
    [entries],
  );
  const item = items.find((x) => x.at === anchor);
  const chapters = of("chapters"),
    questions = of("practice");
  const progress = chapters.filter((x) => read.has(x.at)).length;
  const next =
    items.find((x) => x.at === position) ??
    chapters.find((x) => !read.has(x.at)) ??
    chapters[0] ??
    of("passages")[0];
  const pending = questions.filter((q) =>
    [
      "again",
      "partial",
      "seen",
      "partiel",
      "confusion",
      "indéterminé",
    ].includes(latest.get(q.at) ?? ""),
  );
  const todo = questions.filter((q) => !latest.has(q.at));
  const first =
    pending[0] ??
    todo[0] ??
    questions.find((x) => latest.get(x.at) === "written") ??
    questions[0];
  const send = (event: Event, evaluate = false) => {
    const assisted = evaluate && !connected && session.assisted;
    const op = assisted
      ? "feedface-" + crypto.randomUUID().slice(9)
      : crypto.randomUUID();
    const run = async () => {
      setBusy(true);
      const base = current.current.length;
      const body = JSON.stringify({
        event,
        evaluate,
        consent: assisted ? "opus-020" : evaluate ? "opus-once" : undefined,
        op,
        base,
        version: session.version,
      });
      try {
        const res = await fetch("/api/record", {
          method: "POST",
          cache: "no-store",
          headers: {
            ...secHeaders,
            "X-Ilm-Edition": session.version,
            "Content-Type": "application/json",
          },
          redirect: "error",
          body,
          keepalive: true,
        });
        if (res.status === 401 || res.status === 403) {
          locked();
          return false;
        }
        if (res.status === 409) {
          warn(
            "Une modification plus récente existe. Rechargez la bibliothèque avant de continuer.",
          );
          return false;
        }
        if (!res.ok) throw Error();
        const reply: Entry = await res.json();
        if (reply.seq !== base + 1 || reply.op !== op) throw Error();
        current.current = [...current.current, reply];
        apply(current.current);
        return true;
      } catch {
        try {
          const fresh = await load(session.version);
          if (
            fresh.version === session.version &&
            fresh.entries.some((x) => x.op === op)
          ) {
            current.current = fresh.entries;
            apply(fresh.entries);
            return true;
          }
        } catch {
          /* Keep the action unconfirmed. */
        }
        warn(
          "Enregistrement non confirmé. Rouvrez la bibliothèque pour vérifier.",
        );
        return false;
      } finally {
        setBusy(false);
      }
    };
    queue.current = queue.current.then((ok) => (ok ? run() : false));
    return queue.current;
  };
  async function refreshAttempts(cancel?: string) {
    if (busy) return;
    setBusy(true);
    try {
      if (!(await queue.current)) throw Error();
      if (cancel) {
        const res = await fetch("/api/record", {
          method: "POST",
          headers: {
            ...secHeaders,
            "X-Ilm-Edition": session.version,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ version: session.version, cancel }),
          redirect: "error",
        });
        if (!res.ok)
          warn("Retrait non confirmé. Vérifiez le statut de la demande.");
      }
      const updated = await load(session.version);
      if (updated.entries.length < current.current.length) throw Error();
      current.current = updated.entries;
      apply(updated.entries);
    } catch {
      warn("Actualisation impossible. Rouvrez la séance.");
    } finally {
      setBusy(false);
    }
  }
  const go = (x: Item, area?: Space) => {
    const target =
      area ?? (x.section === "practice" ? 16 : x.section === "words" ? 10 : 2);
    n.go(
      {
        sf: x.section === "practice" ? 17 : 5,
        anchor: x.at,
        book: id,
        area: target,
        part: x.i + 1,
      },
      "M02",
    );
    if (
      ["chapters", "passages", "blocks"].includes(x.section) &&
      position !== x.at
    )
      void send({ kind: "position", at: x.at, value: "" });
  };
  const list = (section: Section) =>
    n.go({
      sf: 6,
      scope: section,
      book: id,
      area: section === "words" ? 10 : 2,
    });
  const openSession = () => n.go({ sf: 4, area: 2, book: id });
  const activated = useRef(false);
  useEffect(() => {
    if (opened && !activated.current) {
      activated.current = true;
      openSession();
    }
  });
  const sessions =
    session.catalog.length > 1 ? (
      <Group title="Séances">
        {session.catalog.map((v, i) => (
          <Row
            key={v.version}
            id={"edition-" + i}
            icon="book"
            desc={
              v.version === session.version
                ? "Séance active"
                : "Ouvrir cette séance"
            }
            run={() => void select(v.version)}
          >
            {v.subtitle}
          </Row>
        ))}
      </Group>
    ) : null;
  const label = (k: Section) => sections.find(([key]) => key === k)![1];
  const edit = () => {
    setDraft(notes.get(item!.at) ?? "");
    show("edit");
  };
  const row = (x: Item, desc?: string) => (
    <Row
      key={x.at}
      id={(sf === 11 && desc ? "note-" : "go-") + x.section + "-" + x.i}
      icon={stars.has(x.at) ? "tag" : read.has(x.at) ? "tick" : "page"}
      desc={
        desc ??
        (x.section === "practice"
          ? (ratings[latest.get(x.at) ?? ""] ?? "À essayer")
          : x.section === "words"
            ? x.body[0]
            : x.section === "cards"
              ? "Fiche · " + (x.i + 1)
              : x.body[0].slice(0, 95) + (x.body[0].length > 95 ? "…" : ""))
      }
      run={() => go(x)}
    >
      <Line text={x.title} />
    </Row>
  );
  const count = (s: Section) => of(s).length;
  const links = sections.map(([key, title, icon]) =>
    !count(key) ? (
      <Meta key={key}>{title} · indisponible</Meta>
    ) : (
      <Row
        key={key}
        id={key}
        icon={icon}
        desc={count(key) + (key === "practice" ? " exercices" : " éléments")}
        run={() => (key === "practice" ? n.tab(16, true) : list(key))}
      >
        {title}
      </Row>
    ),
  );
  const stats = (
    <Group title="Mon parcours">
      <div className="progress">
        <b>
          {progress} sur {chapters.length} sections lues
        </b>
        {!!chapters.length && (
          <progress value={progress} max={chapters.length} />
        )}
        <Meta>
          {history.length} tentatives · {pending.length} à reprendre
        </Meta>
        <Meta>
          {questions.filter((x) => latest.get(x.at) === "alone").length} rappels
          déclarés autonomes. Un seul essai ne suffit pas à établir la maîtrise.
        </Meta>
      </div>
    </Group>
  );
  const close = () => show(null);
  function index(s: Section) {
    return (
      <>
        <Back run={n.back} />
        <h1>{label(s)}</h1>
        {s === "references" && (
          <Notice title="À vérifier">
            Extraits de la transcription. Aucune authentification externe.
          </Notice>
        )}
        {s === "words" && <Meta>Équivalents pédagogiques en contexte.</Meta>}
        <Group title={count(s) + " éléments"}>{of(s).map((x) => row(x))}</Group>
      </>
    );
  }
  function page(): ReactNode {
    if (item) {
      const peers = of(item.section);
      const advance = () => {
        const x = peers[item!.i + 1];
        if (x) go(x);
        else openSession();
      };
      const attempt = history.filter((h) => h.event.at === item.at);
      const voice =
        item.section === "blocks" ||
        b.origins[item.section][item.i][0] === "original"
          ? "Texte original"
          : b.origins[item.section][item.i][0] === "claude"
            ? automatic
              ? b.model === "claude-opus-5-5"
                ? "Opus 5.5 · contrôle automatique"
                : "Claude · contrôle automatique"
              : "Claude · révision Codex"
            : "Édition Codex";
      const source = (
        <details>
          <summary>Source · passage {item.source}</summary>
          <blockquote>
            <Line text={item.proof} />
          </blockquote>
          {b.result.passages[item.source - 1].constraints
            .filter((x) => !item.proof.includes(x))
            .map((x, i) => (
              <Meta key={i}>{x}</Meta>
            ))}
          <Button id="source" run={() => go(of("blocks")[item.source - 1])}>
            Lire en contexte
          </Button>
        </details>
      );
      return (
        <div key={item.at} className="study">
          <div className="bar">
            <Back run={n.back} />
            <Tool
              id="contents"
              icon="list"
              label="Sommaire"
              run={() =>
                item.section === "practice"
                  ? n.tab(16, true)
                  : list(item.section)
              }
            />
            <Button
              id="smaller"
              run={() => setSize((x) => Math.max(17, x - 2))}
            >
              A−
            </Button>
            <Button id="bigger" run={() => setSize((x) => Math.min(33, x + 2))}>
              A+
            </Button>
            <button
              id="star"
              aria-label="Favori"
              aria-pressed={stars.has(item.at)}
              disabled={busy}
              onClick={() =>
                send({
                  kind: "star",
                  at: item.at,
                  value: stars.has(item.at) ? "0" : "1",
                })
              }
            >
              <Icon name="tag" />
            </button>
            <Tool id="annotate" icon="pen" label="Annoter" run={edit} />
          </div>
          <div className="cap">
            {label(item.section)} · {item.i + 1} / {peers.length}
          </div>
          <article className="prose">
            <h1>
              <Line text={item.title} />
            </h1>
            <Meta>{voice}</Meta>
            {item.section === "practice" ? (
              <Practice
                key={item.at}
                tutor={connected}
                change={change}
                refresh={refreshAttempts}
                x={item}
                source={source}
                save={send}
                busy={busy}
                next={advance}
                last={item.i + 1 === peers.length}
                finish={() => n.tab(16, true)}
                attempt={attempt}
              />
            ) : (
              <>
                {item.section === "blocks" || item.section === "passages" ? (
                  <>
                    <Meta>
                      {b.blocks[item.i].speaker} ·{" "}
                      {item.section === "blocks"
                        ? "Copie reçue, sans correction"
                        : b.result.passages[item.i].status === "ambiguous"
                          ? "Passage incertain · consulter l’original"
                          : b.result.passages[item.i].status ===
                              "reported_unverified"
                            ? "Parole rapportée · non vérifiée"
                            : "Lecture corrigée sans vérification audio"}
                    </Meta>
                    <p className="verbatim">
                      <Line text={item.body[0]} />
                    </p>
                    {b.result.notes
                      .filter((x) => x.source === item.i + 1)
                      .map((x, i) => (
                        <aside key={i}>
                          <Line text={x.reading} /> · <Line text={x.caution} />
                        </aside>
                      ))}
                    <Button
                      id="compare"
                      run={() =>
                        go(
                          of(item.section === "blocks" ? "passages" : "blocks")[
                            item.i
                          ],
                        )
                      }
                    >
                      {item.section === "blocks"
                        ? "Voir la correction"
                        : "Comparer à l’original"}
                    </Button>
                  </>
                ) : (
                  <>
                    {item.section === "graphics" ? (
                      <figure>
                        <div className="relation">
                          <b>
                            <Line text={item.body[0]} />
                          </b>
                          <Icon name="down" />
                          <Line text={item.body[1]} />
                          <Icon name="down" />
                          <b>
                            <Line text={item.body[2]} />
                          </b>
                        </div>
                        <figcaption>
                          <Line text={item.body[3]} />
                        </figcaption>
                      </figure>
                    ) : item.section === "cards" ? (
                      <details className="practice">
                        <summary>Retrouver l’idée</summary>
                        <p>
                          <Line text={item.body[0]} />
                        </p>
                      </details>
                    ) : item.section === "references" ? (
                      <>
                        <aside>
                          Extrait brut non authentifié. À vérifier avant de
                          citer.
                        </aside>
                        <p>
                          <Line text={item.proof} />
                        </p>
                      </>
                    ) : (
                      item.body.map((p, i) => (
                        <p key={i}>
                          <Line text={p} />
                        </p>
                      ))
                    )}
                    {source}
                  </>
                )}
                {b.previous?.[item.at] && (
                  <details>
                    <summary>Comparer avec la première rédaction</summary>
                    {b.previous[item.at].map((line, i) => (
                      <p key={i}>
                        <Line text={line} />
                      </p>
                    ))}
                  </details>
                )}
                <div className="actions">
                  {item.i > 0 && (
                    <Button id="prev" run={() => go(peers[item.i - 1])}>
                      Précédent
                    </Button>
                  )}
                  <Button id="next" cls="primary" run={advance}>
                    {item.i + 1 < peers.length ? "Suivant" : "La séance"}
                  </Button>
                </div>
                {item.section === "chapters" && (
                  <button
                    id="read"
                    disabled={busy}
                    aria-pressed={read.has(item.at)}
                    onClick={() =>
                      send({
                        kind: "read",
                        at: item.at,
                        value: read.has(item.at) ? "0" : "1",
                      })
                    }
                  >
                    <Icon name="tick" />
                    {read.has(item.at) ? "Lu · Annuler" : "Marquer comme lu"}
                  </button>
                )}
              </>
            )}
          </article>
          <Group
            title="Mon carnet"
            extra={
              <Button id="note" run={edit}>
                {notes.has(item.at) ? "Modifier" : "Annoter"}
              </Button>
            }
          >
            {notes.has(item.at) ? (
              <p className="mine">
                <Line text={notes.get(item.at)!} />
              </p>
            ) : (
              <Meta>Aucune note sur ce passage.</Meta>
            )}
          </Group>
        </div>
      );
    }
    switch (sf) {
      case 1:
        return (
          <>
            <div className="day">
              <h1>Aujourd’hui</h1>
              <span className="date">
                {new Date().toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <Panorama>
              <div className="cap">
                <Icon name="tag" />
                {position ? "Reprendre" : "À découvrir"} · Séance{" "}
                {String(number).padStart(2, "0")}
              </div>
              <h1>{b.title}</h1>
              <p>{position ? next.title : b.subtitle}</p>
              <div className="actions">
                <Button id="resume" cls="primary" run={() => go(next)}>
                  {position ? "Reprendre" : "Commencer"}
                </Button>
                <Button id="session" icon="book" run={openSession}>
                  La séance
                </Button>
              </div>
            </Panorama>
            <div className="quick">
              <Button
                id="review"
                cls="shortcut"
                icon="cards"
                run={() => n.tab(16, true)}
              >
                <b>Réviser</b>
                <small>
                  {pending.length
                    ? pending.length + " à revoir"
                    : "Rappel actif"}
                </small>
              </Button>
              <Button
                id="summary"
                cls="shortcut"
                icon="page"
                run={() =>
                  count("synthesis") ? go(of("synthesis")[0]) : openSession()
                }
              >
                <b>Synthèse</b>
                <small>
                  {count("synthesis")
                    ? count("synthesis") + " points"
                    : "Indisponible"}
                </small>
              </Button>
              <Button
                id="figures"
                cls="shortcut"
                icon="tree"
                run={() =>
                  count("graphics") ? list("graphics") : openSession()
                }
              >
                <b>Schémas</b>
                <small>
                  {count("graphics")
                    ? count("graphics") + " visuels"
                    : "Indisponible"}
                </small>
              </Button>
            </div>
            <div className="pair">
              <Group
                title="Bibliothèque"
                extra={
                  <Button id="all" run={() => n.tab(2, true)}>
                    Cours
                  </Button>
                }
              >
                <Row cover={4} id="module" run={openSession} desc={b.subtitle}>
                  {b.title}
                </Row>
                {links[2]}
                {links[4]}
              </Group>
              {stats}
            </div>
            <AddButton />
            {sessions}
            <Heritage />
          </>
        );
      case 2:
        return (
          <>
            <div className="cap">Bibliothèque</div>
            <h1>Cours</h1>
            <AddButton />
            {sessions ?? (
              <ModuleList matches={catalog.modules} open={openSession} />
            )}
            <Heritage />
          </>
        );
      case 4:
        return (
          <>
            <Back run={n.back} />
            <div className="opening">
              <div>
                <div className="cap">
                  Séance {String(number).padStart(2, "0")} · Français & arabe
                </div>
                <h1>{b.title}</h1>
                <Meta>{b.subtitle}</Meta>
              </div>
              <Cover num={4} />
            </div>
            <div className="pair">
              <div>
                {b.withheld && Object.values(b.withheld).some((n) => n > 0) && (
                  <Notice title="Édition partielle">
                    Les éléments insuffisamment étayés sont écartés. Le texte
                    original reste intégral.
                  </Notice>
                )}
                <Group title="Étudier">{links.slice(0, 6)}</Group>
              </div>
              <aside>
                <Group title="Sources">{links.slice(6)}</Group>
                {stats}
              </aside>
            </div>
          </>
        );
      case 6:
        return index(n.page.scope as Section);
      case 9:
      case 10: {
        const hits = (sf === 10 ? of("words") : items).filter((x) =>
          tidy(
            x.title +
              " " +
              (x.section === "practice" ? x.body[0] : x.body.join(" ")),
          ).includes(tidy(query.trim())),
        );
        return (
          <>
            {sf === 9 && <Back run={n.back} />}
            <h1>{sf === 9 ? "Recherche" : "Vocabulaire"}</h1>
            <input
              type="search"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Recherche"
              placeholder="Rechercher en français ou en arabe"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <Group title={hits.length + " résultats"}>
              {hits.map((x) =>
                row(
                  x,
                  x.section === "words"
                    ? x.body[0]
                    : label(x.section) + " · " + (x.i + 1),
                ),
              )}
            </Group>
          </>
        );
      }
      case 11:
        return (
          <>
            <div className="cap">Espace personnel</div>
            <h1>Carnet</h1>
            <Row
              id="old-notes"
              icon="note"
              run={() => {
                location.hash = "v1/notebook";
              }}
            >
              Notes et favoris des anciens cours
            </Row>
            <Group title="Mes annotations">
              {notes.size ? (
                [...notes].map(([key, v]) =>
                  row(
                    items.find((x) => x.at === key)!,
                    v,
                  ),
                )
              ) : (
                <Meta>Utilisez le stylo dans un support pour annoter.</Meta>
              )}
            </Group>
            <Group title="Favoris">
              {stars.size ? (
                items.filter((x) => stars.has(x.at)).map((x) => row(x))
              ) : (
                <Meta>Ajoutez un favori depuis le lecteur.</Meta>
              )}
            </Group>
          </>
        );
      case 16:
        return (
          <>
            <div className="cap">Rappel actif</div>
            <h1>Révisions</h1>
            <Row
              id="old-review"
              icon="lang"
              run={() => {
                location.hash = "v1/review";
              }}
            >
              Réviser mes anciens cours
            </Row>
            <div className="feature">
              <div>
                <h2>
                  {pending.length
                    ? pending.length + " à reprendre"
                    : todo.length
                      ? todo.length + " à découvrir"
                      : "Revoir à votre rythme"}
                </h2>
                <p>
                  Expliquez avec vos mots. Vous pourrez consulter le passage
                  après avoir répondu.
                </p>
                {first ? (
                  <Button id="train" cls="primary" run={() => go(first)}>
                    Commencer
                  </Button>
                ) : (
                  <Meta>Aucun exercice admissible pour cette séance.</Meta>
                )}
              </div>
              <Cover num={3} />
            </div>
            {stats}
            {history.some((h) =>
              ["requested", "processing"].includes(
                JSON.parse(h.event.value).rating,
              ),
            ) && (
              <section className="progress">
                <h3>Corrections en attente</h3>
                <p>
                  Écrivez « corrige mes réponses » dans votre fil Codex Ilm,
                  puis actualisez ici. Les retours apparaîtront dans
                  l’historique.
                </p>
                <button
                  className="link"
                  disabled={busy}
                  onClick={() => refreshAttempts()}
                >
                  Actualiser les corrections
                </button>
              </section>
            )}
            <Group title="Exercices">
              {questions.map((x) =>
                row(
                  x,
                  (ratings[latest.get(x.at) ?? ""]
                    ? ratings[latest.get(x.at)!] + " · "
                    : "") + x.body[0],
                ),
              )}
            </Group>
            <Group title="Historique">
              {history.length ? (
                [...history].reverse().map((h) => {
                  const x = JSON.parse(h.event.value);
                  return (
                    <details key={h.op}>
                      <summary>
                        {items.find((i) => i.at === h.event.at)?.title} ·{" "}
                        {ratings[x.rating]}
                      </summary>
                      <Meta>{new Date(h.time).toLocaleString("fr-FR")}</Meta>
                      <p className="mine">
                        <Line text={x.answer || "Sans réponse"} />
                      </p>
                      <Feedback value={x} />
                      {["requested", "processing"].includes(x.rating) && (
                        <RequestState
                          state={x.rating}
                          op={h.op}
                          busy={busy}
                          refresh={refreshAttempts}
                        />
                      )}
                    </details>
                  );
                })
              ) : (
                <Meta>Vos tentatives enregistrées apparaîtront ici.</Meta>
              )}
            </Group>
          </>
        );
    }
  }
  return (
    <>
      <header>
        <div className="top">
          <div>
            <button
              className="brand"
              id="brand"
              onClick={() => {
                leave();
                n.tab(1, true);
              }}
            >
              <svg width="40" viewBox="0 0 48 48" aria-hidden="true" />
              Ilm
            </button>
          </div>
          <Spaces
            space={archived || manual || settings ? 2 : n.space}
            tab={(s) => {
              leave();
              search("");
              n.tab(s, true);
            }}
          />
          <div>
            <Tool
              id="search"
              label="Recherche globale"
              icon="find"
              run={() => {
                leave();
                search("");
                n.go({ sf: 9 });
              }}
            />
            <Tool
              id="menu"
              label="Compte"
              icon="menu"
              run={() => show("info")}
            />
          </div>
        </div>
      </header>
      <main
        className={"online sf" + sf + (item ? " private" : "")}
        ref={n.main}
        tabIndex={-1}
        style={{ "--size": size + "px" } as React.CSSProperties}
      >
        {warning && (
          <Notice title="Synchronisation suspendue">
            {warning}{" "}
            <button onClick={() => location.reload()}>Recharger</button>
          </Notice>
        )}
        {settings ? (
          <div className="manual study">
            <div className="cap">Compte privé</div>
            <h1>Claude dans Ilm</h1>
            <Provider connected={connected} change={change} />
            {connected && (
              <>
                <button
                  className="manualLaunch"
                  onClick={() => (location.hash = "add")}
                >
                  Ajouter un cours →
                </button>
                <button
                  className="link"
                  onClick={() => {
                    leave();
                    n.tab(16, true);
                  }}
                >
                  Réviser mes cours
                </button>
              </>
            )}
          </div>
        ) : manual ? (
          <Manual
            change={change}
            exit={() => {
              leave();
              n.tab(2, true);
            }}
            select={(version) => {
              leave();
              void select(version);
            }}
          />
        ) : archived ? (
          <Heritage route={route} leave={leave} exit={() => n.tab(2, true)} />
        ) : (
          page()
        )}
        <div role="status" className="saved">
          {busy
            ? "Enregistrement…"
            : warning
              ? "Synchronisation suspendue"
              : "Espace privé · En ligne"}
        </div>
      </main>
      {panel === "edit" && item && (
        <Dialog title="Annotation personnelle" close={close}>
          <Meta>{item.title}</Meta>
          <textarea
            aria-label="Annotation"
            spellCheck={false}
            autoCorrect="off"
            autoComplete="off"
            maxLength={3000}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button
            className="primary"
            disabled={busy || !!warning}
            id="save"
            onClick={async () => {
              if (
                await send({ kind: "note", at: item.at, value: draft.trim() })
              )
                close();
            }}
          >
            {draft.trim() ? "Enregistrer" : "Effacer la note"}
          </button>
          {warning && <p>{warning}</p>}
        </Dialog>
      )}
      {panel === "info" && (
        <Dialog title="Ilm · Espace privé" close={close}>
          <button
            id="provider-settings"
            className="manualLaunch"
            onClick={() => {
              close();
              location.hash = "opus";
            }}
          >
            {connected ? "Opus 5.5 · Gérer ma clé" : "Connecter Opus 5.5"}
          </button>
          <p>
            Accès réservé à votre compte ChatGPT. Le hors-ligne est désactivé.
            Les écrits sont conservés par version.
          </p>
          <p>
            {b.model === "claude-opus-5-5"
              ? "Transcription collée par le propriétaire. Supports Opus 5.5 contrôlés automatiquement."
              : automatic
                ? "Verbatim Granola. Supports Claude contrôlés automatiquement."
                : "Copie fournie par le propriétaire. Supports Claude relus et complétés par Codex."}{" "}
            Aucun contrôle audio ou religieux externe. Les références restent à
            vérifier.
          </p>
          <Meta>
            Révision {b.release.slice(0, 12)} · Original {b.sha.slice(0, 12)}
          </Meta>
          <a href="/signout-with-chatgpt?return_to=/" target="_top">
            Se déconnecter
          </a>
        </Dialog>
      )}
    </>
  );
}
function Practice({
  x,
  tutor,
  change,
  refresh,
  source,
  save,
  busy,
  next,
  last,
  finish,
  attempt,
}: {
  x: Item;
  tutor: boolean;
  change: (on: boolean) => void;
  refresh: (op?: string) => Promise<void>;
  source: ReactNode;
  save: (e: Event, evaluate?: boolean) => Promise<boolean>;
  busy: boolean;
  next: () => void;
  last: boolean;
  finish: () => void;
  attempt: Entry[];
}) {
  const [answer, set] = useState(""),
    [revealed, reveal] = useState(false);
  const guard = useRef(false);
  const [submitted, mark] = useState(false);
  const lastAnswer = attempt.length
    ? JSON.parse(attempt[attempt.length - 1].event.value)
    : null;
  async function rate(ai = false) {
    if (guard.current || busy) return;
    guard.current = true;
    const rating = answer.trim() ? "written" : "seen";
    try {
      if (
        await save(
          {
            kind: "attempt",
            at: x.at,
            value: JSON.stringify({ answer, rating }),
          },
          ai,
        )
      ) {
        mark(true);
        reveal(true);
      }
    } finally {
      guard.current = false;
    }
  }
  return (
    <div className="practice">
      <Meta>
        {attempt.length
          ? attempt.length + (attempt.length === 1 ? " essai" : " essais")
          : "Premier essai"}
      </Meta>
      <p>
        <Line text={x.body[0]} />
      </p>
      {!revealed ? (
        <>
          <textarea
            maxLength={3000}
            aria-label="Votre réponse"
            placeholder="Avec vos mots…"
            value={answer}
            disabled={busy}
            autoComplete="off"
            onChange={(e) => set(e.target.value)}
          />
          {!tutor && answer.trim() && (
            <Provider compact connected={false} change={change} />
          )}
          {tutor && answer.trim() && (
            <div className="checkPanel">
              <button
                className="primary"
                id="ask-opus"
                disabled={busy}
                onClick={() => rate(true)}
              >
                {busy ? "Analyse en cours…" : "Corriger ma réponse"}
              </button>
              <Meta>
                Opus compare vos mots au passage du cours, à la question et à la
                réponse attendue. Jusqu’à 0,20 € TTC par correction si 1 $
                revient à 2 € TTC maximum.
              </Meta>
            </div>
          )}
          <button
            id="reveal"
            className={answer.trim() ? "link" : "primary"}
            disabled={busy}
            onClick={() => rate()}
          >
            {answer.trim()
              ? "Enregistrer sans note et voir un exemple"
              : "Voir un exemple de réponse"}
          </button>
          {busy && <Meta>Enregistrement en cours…</Meta>}
        </>
      ) : (
        <>
          {answer.trim() && (
            <>
              <Meta>Votre réponse</Meta>
              <p>
                <Line text={answer} />
              </p>
            </>
          )}
          {submitted && lastAnswer && <Feedback value={lastAnswer} />}
          {submitted &&
            lastAnswer &&
            ["requested", "processing"].includes(lastAnswer.rating) && (
              <RequestState
                state={lastAnswer.rating}
                op={attempt[attempt.length - 1].op}
                busy={busy}
                refresh={refresh}
              />
            )}
          <Meta>Exemple de réponse</Meta>
          <p>
            <Line text={x.body[1]} />
          </p>
          <details>
            <summary>Approfondir</summary>
            <p>
              <Line text={x.body[3]} />
            </p>
            <Meta>{x.body[2]}</Meta>
          </details>
          {source}
          <div className="actions">
            <button
              className="link"
              onClick={() => {
                set("");
                reveal(false);
                mark(false);
              }}
            >
              Réessayer
            </button>
            <button
              id="continue"
              className="primary"
              onClick={last ? finish : next}
            >
              {last ? "Terminer" : "Suivant"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
function RequestState({
  state,
  op,
  busy,
  refresh,
}: {
  state: string;
  op: string;
  busy: boolean;
  refresh: (op?: string) => Promise<void>;
}) {
  return (
    <section className="checkPanel" aria-live="polite">
      <h3>
        {state === "requested" ? "Réponse enregistrée" : "Correction demandée"}
      </h3>
      {state === "requested" && (
        <p>
          Dans les 24 h, écrivez « corrige mes réponses » dans votre fil Codex
          Ilm. Vous pouvez regrouper plusieurs réponses. Aucun envoi à Claude
          avant cette étape.
        </p>
      )}
      <button disabled={busy} className="link" onClick={() => refresh()}>
        Actualiser la correction
      </button>
      {state === "requested" && (
        <button disabled={busy} className="link" onClick={() => refresh(op)}>
          Retirer la demande
        </button>
      )}
    </section>
  );
}
function Feedback({
  value,
}: {
  value: {
    rating: string;
    interrupted?: boolean;
    feedback?: {
      acquis: string;
      precision: string;
      relance: string;
      preuve: string;
    };
  };
}) {
  const f = value.feedback;
  if (["expired", "cancelled", "review", "unconfirmed"].includes(value.rating))
    return <Meta>{ratings[value.rating]} · Réponse conservée sans note.</Meta>;
  if (!f)
    return value.interrupted ? (
      <Meta>
        Analyse non confirmée. Réponse conservée sans note. Ne relancez pas
        avant vérification.
      </Meta>
    ) : null;
  return (
    <section>
      <Meta>Analyse d’Opus · {ratings[value.rating]}</Meta>
      <p>
        <Line text={f.acquis} />
      </p>
      <p>
        <Line text={f.precision} />
      </p>
      <details>
        <summary>Extrait utilisé</summary>
        <Line text={f.preuve} />
      </details>
      <h3>Pour aller plus loin</h3>
      <Line text={f.relance} />
    </section>
  );
}
void load()
  .then((session) => mount(session))
  .catch(locked);
