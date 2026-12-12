import { useState, useLayoutEffect, useRef, Fragment } from "react";
import { createRoot } from "react-dom/client";
import {
  Arabic,
  Button,
  Cover,
  Group,
  Icon,
  Meta,
  Row,
  type Glyph,
} from "./ui";
import { enter } from "./motion";
import "./atlas/roles.css";
import "./atlas/foundation.css";
import "./local.css";
import "./private.css";

type Block = { speaker: string; text: string };
type Link = { source: number; proof: string };
type Products = {
  passages: (Block & { status: string; constraints: string[] })[];
  notes: { source: number; reading: string; caution: string }[];
  synthesis: (Link & { point: string })[];
  chapters: (Link & { title: string; body: string })[];
  cards: (Link & { concept: string; explanation: string })[];
  words: (Link & { ar: string; fr: string; use: string })[];
  graphics: (Link & {
    title: string;
    left: string;
    relation: string;
    right: string;
    context: string;
  })[];
  practice: (Link & {
    question: string;
    answer: string;
    criteria: string;
    explanation: string;
  })[];
  references: Link[];
};
type Edition = {
  sha: string;
  blocks: Block[];
  result?: Products;
  model?: string;
  title?: string;
  subtitle?: string;
  editorial?: boolean;
  release?: string;
  parent?: string;
  origins?: Record<keyof Products, ["claude" | "codex", number][]>;
};
export function Line({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/([\u0600-\u06ff]+(?:[ \t]+[\u0600-\u06ff]+)*)/u)
        .map((part, i) => (i % 2 ? <Arabic key={i}>{part}</Arabic> : part))}
    </>
  );
}
const choices: [keyof Omit<Products, "notes">, string, Glyph][] = [
  ["chapters", "Cours structuré", "book"],
  ["synthesis", "Synthèse", "page"],
  ["cards", "Fiches de connaissances", "cards"],
  ["graphics", "Schémas", "tree"],
  ["words", "Vocabulaire", "lang"],
  ["practice", "Exercices et révision", "compass"],
  ["references", "Références citées", "tag"],
  ["passages", "Transcription corrigée", "pen"],
];
type View = "home" | "source" | "origin" | (typeof choices)[number][0];

export function Reader({ data }: { data: Edition }) {
  const { blocks, result: r } = data;
  const credit = data.editorial
    ? "Édition IA · Codex, sans appel API"
    : data.origins
      ? "Support préparé par Claude · révision et compléments Codex"
      : "Support préparé par Claude";
  const originOf = (kind: keyof Products, index: number) => {
    const record = data.origins?.[kind][index];
    return record
      ? record[0] === "claude"
        ? "Claude · relu par Codex"
        : "Édition Codex"
      : "";
  };
  const [view, setView] = useState<View>("home"),
    [query, search] = useState(""),
    [size, resize] = useState(21);
  const [again, mark] = useState<number[]>([]),
    [done, remember] = useState<number[]>([]);
  const [pos, select] = useState(0),
    [attempt, answer] = useState(""),
    [revealed, reveal] = useState(false);
  const [focus, pin] = useState(0);
  const main = useRef<HTMLElement>(null);
  const prev = useRef<{ view: View; y: number }[]>([]);
  const scroll = useRef(0);
  const [closed, close] = useState(false);
  const title = choices.find((c) => c[0] === view)?.[1];
  const go = (to: View, n = 0) => {
    if (to === "source") search("");
    prev.current.push({ view, y: window.scrollY });
    scroll.current = 0;
    pin(n);
    setView(to);
  };
  function back() {
    const item = prev.current.pop();
    scroll.current = item?.y ?? 0;
    pin(0);
    setView(item?.view ?? "home");
  }
  useLayoutEffect(() => {
    main.current?.focus({ preventScroll: true });
    enter(main.current, "M01");
    if (focus)
      document
        .getElementById("part-" + focus)
        ?.scrollIntoView({ block: "center" });
    else window.scrollTo(0, scroll.current);
  }, [view, focus]);
  const terms = (s: string) =>
    s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const hits = blocks
    .map((b, i) => ({ b, i }))
    .filter(({ b }) => terms(b.text).includes(terms(query.trim())));
  const proof = (x: Link) => {
    const key = view as Exclude<keyof Products, "passages" | "notes">;
    const idx = r?.[key]?.indexOf(x as never) ?? -1;
    return (
      <details>
        <summary>Source · passage {x.source}</summary>
        {data.origins && <Meta>{originOf(key, idx)}</Meta>}
        <Meta>Extrait original · sans correction</Meta>
        <blockquote>
          <Line text={x.proof} />
        </blockquote>
        {r?.notes
          .filter((n) => n.source === x.source && x.proof.includes(n.reading))
          .map((n, i) => (
            <aside key={i}>
              <Line text={n.caution} />
            </aside>
          ))}
        {r?.passages[x.source - 1].constraints.map((z, i) => (
          <p key={i}>
            <Line text={z} />
          </p>
        ))}
        <Button
          id={"see-" + view + "-" + idx}
          run={() => go("source", x.source)}
        >
          Lire en contexte
        </Button>
      </details>
    );
  };
  const set = (i: number) => {
    select(i);
    reveal(false);
    answer("");
  };
  const question = r?.practice[pos];
  if (closed)
    return (
      <main>
        <Group title="Lecture fermée">
          <Meta>Fermez cet onglet pour quitter le fichier privé.</Meta>
        </Group>
      </main>
    );
  const name =
    view === "source"
      ? "Transcription originale"
      : view === "origin"
        ? "Provenance"
        : title;
  return (
    <>
      <header className="privtop">
        <div>
          {view === "home" ? (
            <span className="brand">
              <Icon name="book" /> Ilm
            </span>
          ) : (
            <Button id="back" run={back} icon="back">
              Retour
            </Button>
          )}
          <Button id="close" run={() => close(true)} icon="close">
            Fermer
          </Button>
        </div>
      </header>
      <main
        className="private"
        ref={main}
        tabIndex={-1}
        style={{ "--size": size + "px" } as React.CSSProperties}
      >
        {view === "home" ? (
          <>
            <div className="opening">
              <div>
                <div className="cap">Bibliothèque privée</div>
                <h1>
                  {data.title ||
                    r?.chapters[0]?.title ||
                    "Introduction au module"}
                </h1>
                {data.subtitle && <p className="subtitle">{data.subtitle}</p>}
              </div>
              <Cover num={4} />
            </div>
            <div className="feature">
              <div>
                <div className="cap">Séance 01 · Français et arabe</div>
                <h2>{r ? "Étudier la séance" : "Lire la transcription"}</h2>
                <Meta>
                  {blocks.length} passages ·{" "}
                  {r ? credit : "Texte transmis directement"}
                </Meta>
                <Button
                  id="read"
                  cls="primary"
                  run={() => go(r ? "chapters" : "source")}
                >
                  {r ? "Ouvrir le cours" : "Ouvrir le texte"}
                </Button>
              </div>
            </div>
            {r ? (
              <Group title="Supports">
                {choices.map(([key, label, icon]) =>
                  r[key].length ? (
                    <Row
                      id={key}
                      icon={icon}
                      key={key}
                      run={() => go(key)}
                      desc={
                        key === "practice"
                          ? again.length + " à revoir dans cette session"
                          : r[key].length + " éléments"
                      }
                    >
                      {label}
                    </Row>
                  ) : null,
                )}
              </Group>
            ) : (
              <Meta>
                La transcription est disponible. Les supports Claude n’ont pas
                encore été produits.
              </Meta>
            )}
            <Group title="Document source">
              <Row id="source" icon="page" run={() => go("source")}>
                Original et recherche
              </Row>
              <Row id="origin" icon="tag" run={() => go("origin")}>
                Provenance et version
              </Row>
            </Group>
          </>
        ) : (
          <article>
            <div className="cap">Ilm · Lecture privée</div>
            <h1>{name}</h1>
            {view === "origin" ? (
              <>
                <p>
                  Texte transmis directement par le propriétaire, déclaré issu
                  de Granola. Intégralité non vérifiée auprès du service.
                </p>
                <div className="leaf">
                  <Meta>Empreinte SHA-256 de la copie reçue</Meta>
                  <code>{data.sha}</code>
                </div>
                {r && (
                  <p>
                    {data.origins ? "Édition révisée" : "Version 1"} ·{" "}
                    {data.editorial ? credit : data.model} · {data.release}
                  </p>
                )}
                <p>
                  {data.parent && (
                    <>
                      Les supports de Claude ont été relus et complétés par
                      Codex. Les sources indiquent la provenance de chaque
                      élément. Empreinte de la version reçue de Claude ·{" "}
                      <code>{data.parent}</code>
                      <br />
                      <br />
                    </>
                  )}
                  Les passages sont des repères de lecture. Aucune source
                  religieuse externe n’a été vérifiée. Aucun contrôle audio. Les
                  fiches, schémas, explications et traductions sont des aides à
                  l’étude. Les citations brutes peuvent contenir des erreurs.
                </p>
              </>
            ) : (
              <>
                <div className="privtools">
                  <Meta>{view === "source" ? "Texte brut" : credit}</Meta>
                  <Button
                    id="smaller"
                    label="Réduire le texte"
                    run={() => resize(Math.max(size - 2, 17))}
                  >
                    A−
                  </Button>
                  <Button
                    id="bigger"
                    label="Agrandir le texte"
                    run={() => resize(Math.min(size + 2, 33))}
                  >
                    A+
                  </Button>
                </div>
                {view === "source" && (
                  <>
                    <input
                      type="search"
                      aria-label="Rechercher dans le texte"
                      placeholder="Rechercher un passage…"
                      spellCheck={false}
                      autoComplete="off"
                      autoCorrect="off"
                      value={query}
                      onChange={(e) => {
                        search(e.target.value);
                        pin(0);
                      }}
                    />
                    <Meta>
                      {focus ? blocks.length : hits.length} passage(s) · ordre
                      d’origine
                    </Meta>
                    <div className="prose">
                      {(focus ? blocks.map((b, i) => ({ b, i })) : hits).map(
                        ({ b, i }) => (
                          <div
                            key={i}
                            id={"part-" + (i + 1)}
                            className={focus === i + 1 ? "leaf chosen" : "leaf"}
                          >
                            <Meta>
                              {b.speaker} · {i + 1} / {blocks.length}
                            </Meta>
                            <p className="verbatim">
                              <Line text={b.text} />
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </>
                )}
                {r && (
                  <div className="prose">
                    {view === "passages" &&
                      (data.editorial || data.origins) && (
                        <aside>
                          Lecture corrigée du texte fourni. Ponctuation et
                          graphies harmonisées, hésitations conservées. Les
                          incertitudes sont annotées. Aucune écoute audio.
                        </aside>
                      )}
                    {view === "words" && (
                      <aside>
                        Traductions et graphies pédagogiques. Ouvrez la source
                        pour distinguer le terme capté de l’équivalent proposé.
                      </aside>
                    )}
                    {view === "references" && (
                      <aside>
                        Extraits à contrôler avant de citer ou mémoriser. Aucune
                        authentification.
                      </aside>
                    )}
                    {view === "passages" &&
                      r.passages.map((b, i) => (
                        <div className="leaf" key={i}>
                          <Meta>
                            {b.speaker} · {i + 1} ·{" "}
                            {data.origins && originOf("passages", i) + " · "}{" "}
                            {b.status === "teaching"
                              ? "Enseignement"
                              : b.status === "ambiguous"
                                ? "Passage incertain"
                                : b.status === "reported_unverified"
                                  ? "Parole rapportée, non vérifiée"
                                  : "Autre intervention"}
                          </Meta>
                          <p>
                            <Line text={b.text} />
                          </p>
                          {r.notes
                            .filter((n) => n.source === i + 1)
                            .map((n, j) => (
                              <aside key={j}>
                                <Line text={n.reading} /> ·{" "}
                                <Line text={n.caution} />
                              </aside>
                            ))}
                          <Button
                            id={"raw-" + i}
                            run={() => go("source", i + 1)}
                          >
                            Comparer à l’original
                          </Button>
                        </div>
                      ))}
                    {view === "chapters" &&
                      r.chapters.map((x, i) => (
                        <Fragment key={i}>
                          <h2>
                            <span className="step">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <Line text={x.title} />
                          </h2>
                          <p>
                            <Line text={x.body} />
                          </p>
                          {proof(x)}
                        </Fragment>
                      ))}
                    {view === "chapters" && r.practice.length > 0 && (
                      <Button
                        id="train"
                        cls="primary"
                        run={() => go("practice")}
                      >
                        Passer au rappel actif
                      </Button>
                    )}
                    {view === "synthesis" &&
                      r.synthesis.map((x, i) => (
                        <div key={i}>
                          <p>
                            <Line text={x.point} />
                          </p>
                          {proof(x)}
                        </div>
                      ))}
                    {view === "cards" &&
                      r.cards.map((x, i) => (
                        <div className="practice" key={i}>
                          <Meta>
                            Fiche {i + 1} / {r.cards.length}
                          </Meta>
                          <h2>
                            <Line text={x.concept} />
                          </h2>
                          <details>
                            <summary>Retrouver l’idée</summary>
                            <p>
                              <Line text={x.explanation} />
                            </p>
                          </details>
                          {proof(x)}
                        </div>
                      ))}
                    {view === "words" &&
                      r.words.map((x, i) => (
                        <div className="leaf" key={i}>
                          <h2>
                            <Arabic>{x.ar}</Arabic> · {x.fr}
                          </h2>
                          <p>
                            <Line text={x.use} />
                          </p>
                          {proof(x)}
                        </div>
                      ))}
                    {view === "references" &&
                      r.references.map((x, i) => (
                        <div className="leaf" key={i}>
                          <Meta>Extrait brut · référence non vérifiée</Meta>
                          <p>
                            <Line text={x.proof} />
                          </p>
                          {proof(x)}
                        </div>
                      ))}
                    {view === "graphics" &&
                      r.graphics.map((x, i) => (
                        <figure key={i}>
                          <h2>
                            <span className="step">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <Line text={x.title} />
                          </h2>
                          <div className="relation">
                            <b>
                              <Line text={x.left} />
                            </b>
                            <Icon name="down" />
                            <Line text={x.relation} />
                            <Icon name="down" />
                            <b>
                              <Line text={x.right} />
                            </b>
                          </div>
                          <figcaption>
                            <Line text={x.context} />
                          </figcaption>
                          {proof(x)}
                        </figure>
                      ))}
                    {view === "practice" &&
                      done.length === r.practice.length && (
                        <div className="practice">
                          <h2>Session terminée</h2>
                          <p>
                            {done.length} réponses retrouvées selon votre
                            auto-évaluation. Refaites le parcours sans les notes
                            lors d’une prochaine séance.
                          </p>
                          <Button
                            id="restart"
                            run={() => {
                              remember([]);
                              mark([]);
                              set(0);
                            }}
                          >
                            Recommencer
                          </Button>
                        </div>
                      )}
                    {view === "practice" &&
                      question &&
                      done.length !== r.practice.length && (
                        <div className="practice">
                          <Meta>
                            Rappel {pos + 1} / {r.practice.length} ·
                            Auto-évaluation
                          </Meta>
                          <p>
                            <Line text={question.question} />
                          </p>
                          {!revealed ? (
                            <>
                              <textarea
                                spellCheck={false}
                                autoComplete="off"
                                aria-label="Votre réponse"
                                value={attempt}
                                onChange={(e) => answer(e.target.value)}
                              />
                              <Button
                                id="reveal"
                                cls="primary"
                                run={() => reveal(true)}
                              >
                                Comparer ma réponse
                              </Button>
                            </>
                          ) : (
                            <>
                              <Meta>Votre réponse</Meta>
                              <p>{attempt || "Sans réponse"}</p>

                              {[
                                question.answer,
                                question.criteria,
                                question.explanation,
                              ].map((v, i) => (
                                <Fragment key={i}>
                                  <Meta>
                                    {
                                      [
                                        "Réponse attendue",
                                        "Pour vous évaluer",
                                        "Explication",
                                      ][i]
                                    }
                                  </Meta>
                                  <p>
                                    <Line text={v} />
                                  </p>
                                </Fragment>
                              ))}
                              {proof(question)}
                              <div className="actions">
                                {(attempt.trim()
                                  ? ["À revoir", "Retrouvé seul"]
                                  : ["À revoir"]
                                ).map((x, i) => (
                                  <Button
                                    id={"mark-" + i}
                                    key={x}
                                    run={() => {
                                      window.scrollTo(0, 0);
                                      const ok = i === 1 && !!attempt.trim();
                                      const pending = again.filter(
                                        (j) => j !== pos,
                                      );
                                      const complete = done.filter(
                                        (j) => j !== pos,
                                      );
                                      if (ok) complete.push(pos);
                                      else pending.push(pos);
                                      mark(pending);
                                      remember(complete);
                                      const unseen = r.practice.findIndex(
                                        (_, j) =>
                                          !pending.includes(j) &&
                                          !complete.includes(j),
                                      );
                                      set(
                                        unseen < 0 ? (pending[0] ?? 0) : unseen,
                                      );
                                    }}
                                  >
                                    {x}
                                  </Button>
                                ))}
                              </div>
                            </>
                          )}
                          {again.some((j) => j !== pos) && (
                            <Button
                              id="retry"
                              run={() => set(again.find((j) => j !== pos)!)}
                            >
                              Revoir une question en attente
                            </Button>
                          )}
                          <Meta>
                            {done.length} rappel(s) déclaré(s) · {again.length}{" "}
                            à revoir. Progression de cette session uniquement.
                          </Meta>
                        </div>
                      )}
                  </div>
                )}
              </>
            )}
          </article>
        )}
        {view !== "home" && (
          <Button id="return" icon="back" run={back}>
            Retour
          </Button>
        )}
      </main>
    </>
  );
}
async function open() {
  const slot = document.querySelector("template")!;
  const root = createRoot(document.getElementById("app")!);
  try {
    const raw = Uint8Array.from(atob(slot.content.textContent || ""), (c) =>
      c.charCodeAt(0),
    );
    slot.remove();
    const data: Edition = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(raw),
    );
    const bytes = new TextEncoder().encode(
      data.blocks.map((b) => b.text).join(""),
    );
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    if (
      !bytes.length ||
      Array.from(new Uint8Array(digest), (c) =>
        c.toString(16).padStart(2, "0"),
      ).join("") !== data.sha
    )
      throw Error();
    root.render(<Reader data={data} />);
  } catch {
    root.render(
      <main>
        La copie est absente ou son intégrité n’a pas pu être confirmée.
      </main>,
    );
  }
}
void open();
