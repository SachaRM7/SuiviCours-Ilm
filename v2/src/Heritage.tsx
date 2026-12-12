import { Pathway } from "./ArchiveStudy";
import {
  StudyProvider,
  Notebook,
  Mark,
  Progress,
  Review,
} from "./ArchiveStudy";
import { useState, useEffect, type ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Row, Group, Back, Button, Meta, Notice } from "./ui";
import { Line } from "./Line";
import "./heritage.css";
type FileRef = { parts: string[]; size: number; digest: string };
type Media = FileRef & {
  mime: string;
  promptUtilise?: string;
  verification?: { faite: boolean; conforme: boolean; defauts: string[] };
};
type Course = {
  key: string;
  module: string;
  name: string;
  date: string;
  number: number;
  file: FileRef;
  supports: number;
  images: number;
  audio: number;
};
export type Book = {
  modules: { key: string; name: string; teacher: string }[];
  courses: Course[];
  lexicon: FileRef;
  revision?: { mode: string; index: number | string; flipped: boolean };
  marks: { label: string }[];
};
type Support = {
  key: string;
  version: string;
  type: string;
  contenu: string;
  createdAt: string;
  history?: Support[];
};
type Details = {
  items: Support[];
  audio: Media[];
  images: Media[];
  draft: Record<string, string>;
  steps: Record<string, { fait: boolean; obsolete: boolean }>;
  jobs: {
    createdAt: string;
    status: string;
    stepTitle: string;
    text?: string;
  }[];
  refs: {
    texteCours: string;
    texteArabe: string;
    texteExact: string;
    sourceIdentifiee: string;
    statutAuto: string;
    valide: boolean;
    choixTexte?: string;
    textePersonnalise?: string;
    choixSource?: string;
  }[];
};
export type Term = {
  arabe: string;
  translitteration: string;
  glose: string;
  gloseAlternatives?: string[];
  courses: string[];
};
const endpoint = "/api/heritage";
const names: Record<string, string> = {
  synthese: "Synthèse",
  fiche: "Fiche",
  transcription_brute: "Transcription originale",
  transcription_corrigee: "Transcription corrigée",
  correction: "Correction",
  image: "Image",
  transcription: "Transcription",
  sources: "Sources",
};
const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
function date(s: string) {
  return s && Number.isFinite(Date.parse(s))
    ? new Date(s).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
}
async function data(ref: FileRef, signal: AbortSignal) {
  const output = new Uint8Array(ref.size);
  let offset = 0;
  for (let i = 0; i < ref.parts.length; i += 4) {
    const blocks = await Promise.all(
      ref.parts.slice(i, i + 4).map(async (key) => {
        const r = await fetch(endpoint, {
          cache: "no-store",
          redirect: "error",
          headers: { "X-Ilm": "2", "X-Ilm-Piece": key },
          signal,
        });
        if (!r.ok) throw Error();
        return atob((await r.json()).base);
      }),
    );
    for (const b of blocks) {
      for (let j = 0; j < b.length; j++) output[offset++] = b.charCodeAt(j);
    }
  }
  const sum = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", output)),
    (v) => v.toString(16).padStart(2, "0"),
  ).join("");
  if (offset !== ref.size || sum !== ref.digest) throw Error();
  return output;
}
async function read<T>(ref: FileRef, signal: AbortSignal): Promise<T> {
  return JSON.parse(
    new TextDecoder("utf-8", { fatal: true }).decode(await data(ref, signal)),
  );
}
function failure() {
  return (
    <Notice title="Lecture interrompue">
      La copie n’a pas pu être vérifiée.{" "}
      <button onClick={() => location.reload()}>Réessayer</button>
    </Notice>
  );
}
function FileView<T>({
  file,
  children,
}: {
  file: FileRef;
  children: (t: T) => ReactNode;
}) {
  const [value, set] = useState<T | null>();
  useEffect(() => {
    const c = new AbortController();
    read<T>(file, c.signal)
      .then((v) => {
        if (!c.signal.aborted) set(v);
      })
      .catch(() => {
        if (!c.signal.aborted) set(null);
      });
    return () => c.abort();
  }, [file]);
  return value === undefined ? (
    <Meta>Ouverture…</Meta>
  ) : value === null ? (
    failure()
  ) : (
    children(value)
  );
}
function Viewer({ file, label }: { file: Media; label: string }) {
  const [url, set] = useState<string | null>();
  useEffect(() => {
    const c = new AbortController();
    let local = "";
    data(file, c.signal)
      .then((b) => {
        if (c.signal.aborted) return;
        local = URL.createObjectURL(new Blob([b], { type: file.mime }));
        set(local);
      })
      .catch(() => {
        if (!c.signal.aborted) set(null);
      });
    return () => {
      c.abort();
      if (local) URL.revokeObjectURL(local);
    };
  }, [file]);
  if (url === null) return failure();
  if (!url) return <Meta>Vérification du fichier…</Meta>;
  return file.mime === "image/png" ? (
    <>
      <img alt={label} src={url} />
      <Meta>
        {file.verification?.faite
          ? file.verification.conforme
            ? "Vérifié en V1"
            : "Des réserves ont été signalées en V1"
          : "Vérification non enregistrée en V1"}
      </Meta>
      {file.verification?.defauts?.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
      {file.promptUtilise && (
        <details>
          <summary>Consigne d’origine</summary>
          <p className="mine">{file.promptUtilise}</p>
        </details>
      )}
    </>
  ) : (
    <audio aria-label={label} controls src={url} />
  );
}
function Prose({ text }: { text: string }) {
  const [plain, toggle] = useState(false);
  return (
    <>
      <Button id="v1-original" run={() => toggle(!plain)}>
        {plain ? "Lecture mise en page" : "Texte tel qu’enregistré"}
      </Button>
      <article className="prose">
        {plain ? (
          <div className="mine">
            <Line text={text} />
          </div>
        ) : (
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ children }) => <span>{children}</span>,
              img: ({ alt }) => <span>{alt}</span>,
              p: ({ children }) => <p dir="auto">{children}</p>,
            }}
          >
            {text}
          </Markdown>
        )}
      </article>
    </>
  );
}
function Dictionary({
  words,
  course,
  book,
}: {
  words: Term[];
  course?: Course;
  book: Book;
}) {
  const [q, set] = useState("");
  const items = words.filter(
    (w) =>
      (!course || w.courses.includes(course.key)) &&
      fold([w.arabe, w.translitteration, w.glose].join(" ")).includes(fold(q)),
  );
  return (
    <>
      <input
        type="search"
        aria-label="Rechercher dans les mots de la V1"
        placeholder="Mot français ou arabe"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      <Group title={items.length + " entrées"}>
        {items.map((w, i) => (
          <details key={i}>
            <summary>
              <b lang="ar" dir="rtl">
                {w.arabe}
              </b>{" "}
              · {w.translitteration}
            </summary>
            <p>{w.glose}</p>
            {w.gloseAlternatives?.map((x, j) => (
              <p key={j}>{x}</p>
            ))}
            {book.courses
              .filter((c) => w.courses.includes(c.key))
              .map((c) => (
                <a href={"#v1/" + c.key} key={c.key}>
                  {c.name}
                </a>
              ))}
          </details>
        ))}
      </Group>
    </>
  );
}
function Reader({
  book,
  c,
  d,
  part,
  sub,
}: {
  book: Book;
  c: Course;
  d: Details;
  part: string;
  sub: string;
}) {
  const go = (suffix: string) => {
    location.hash = "v1/" + c.key + "/" + suffix;
  };
  const rank = (t: string) =>
    [
      "transcription_corrigee",
      "synthese",
      "fiche",
      "transcription_brute",
    ].indexOf(t);
  const steps = [...d.items]
    .sort((a, b) => rank(a.type) - rank(b.type))
    .map((x) => ({ at: c.key + "/" + x.key, title: names[x.type] || x.type }));
  const a = d.items.find((x) => x.key === part);
  if (a) {
    const item = sub ? a.history?.find((x) => x.key === sub) : a;
    if (!item) return failure();
    return (
      <>
        <h1>{names[a.type] || a.type}</h1>
        <Meta>
          {c.name} · Version {item.version} · {date(item.createdAt)}
        </Meta>
        <Mark at={[c.key, part, sub].filter(Boolean).join("/")} />
        <Prose text={item.contenu} />
        {!sub && <Pathway steps={steps} current={c.key + "/" + part} />}
        {!sub && !!a.history?.length && (
          <Group title="Versions conservées">
            {a.history.map((v) => (
              <Row
                key={v.key}
                id={"history-" + v.key}
                run={() => go(part + "/" + v.key)}
                desc={date(v.createdAt)}
              >
                Version {v.version}
              </Row>
            ))}
          </Group>
        )}
      </>
    );
  }
  if (part === "review")
    return (
      <FileView<Term[]> file={book.lexicon}>
        {(words) => <Review words={words} course={c.key} book={book} />}
      </FileView>
    );
  if (part === "words")
    return (
      <FileView<Term[]> file={book.lexicon}>
        {(words) => <Dictionary words={words} course={c} book={book} />}
      </FileView>
    );
  if (part === "refs")
    return (
      <>
        <h1>Références</h1>
        {d.refs.length ? (
          <Mark at={c.key + "/refs"} />
        ) : (
          <Meta>Aucune référence enregistrée.</Meta>
        )}
        <Meta>Statuts repris de la V1. Aucune nouvelle vérification.</Meta>
        {d.refs.map((v, i) => (
          <details key={i}>
            <summary>
              {v.sourceIdentifiee || "Référence " + (i + 1)} ·{" "}
              {v.valide ? "validée en V1" : "à vérifier"}
            </summary>
            <Meta>
              {v.statutAuto} · {v.choixTexte}
            </Meta>
            {[
              v.texteCours,
              v.texteArabe,
              v.texteExact,
              v.textePersonnalise,
              v.choixSource,
            ].map(
              (s, j) =>
                s && (
                  <div key={j}>
                    <Meta>
                      {
                        [
                          "Cours",
                          "Arabe",
                          "Texte exact enregistré",
                          "Texte personnel",
                          "Source retenue",
                        ][j]
                      }
                    </Meta>
                    <p dir="auto">
                      <Line text={s} />
                    </p>
                  </div>
                ),
            )}
          </details>
        ))}
      </>
    );
  if (part === "draft" && d.draft[sub])
    return (
      <>
        <h1>Brouillon · {names[sub] || sub}</h1>
        <Meta>État personnel non publié</Meta>
        <p className="mine">
          <Line text={d.draft[sub]} />
        </p>
      </>
    );
  if (part === "audio" || part === "images") {
    const file = d[part][Number(sub)];
    if (!file) return failure();
    return (
      <>
        <h1>
          {part === "audio" ? "Audio" : "Image"} {Number(sub) + 1}
        </h1>
        <Meta>{c.name}</Meta>
        <Mark at={[c.key, part, sub].join("/")} />
        <Viewer file={file} label={c.name + " · " + (Number(sub) + 1)} />
      </>
    );
  }
  if (part) return failure();
  return (
    <>
      <div className="cap">
        Séance {c.number} · {date(c.date)}
      </div>
      <h1>{c.name}</h1>
      <Progress course={c.key} />
      <Pathway steps={steps} />
      <Mark at={c.key} />
      <Button id="v1-review" cls="primary" run={() => go("review")}>
        Réviser le vocabulaire
      </Button>
      <Group title="Supports">
        {!d.items.length && (
          <Meta>Aucun support enregistré dans cette séance en V1.</Meta>
        )}
        {d.items.map((v, i) => (
          <Row
            key={v.key}
            id={"v1-support-" + i}
            icon="page"
            desc={"Version " + v.version + " · " + date(v.createdAt)}
            run={() => go(v.key)}
          >
            {names[v.type] || v.type}
          </Row>
        ))}
        {(["images", "audio"] as const).map((t) =>
          d[t].map((f, i) => (
            <Row
              key={t + i}
              id={t + "-" + i}
              icon={t === "images" ? "tree" : "book"}
              run={() => go(t + "/" + i)}
              desc={(f.size / 1e6).toFixed(1) + " Mo"}
            >
              {t === "images" ? "Image" : "Audio"} {i + 1}
            </Row>
          )),
        )}
        {!!d.refs.length && (
          <Row id="v1-references" icon="page" run={() => go("refs")}>
            Références · {d.refs.length}
          </Row>
        )}
        <Row id="v1-words" icon="lang" run={() => go("words")}>
          Vocabulaire de la séance
        </Row>
      </Group>
      <Notebook book={book} course={c.key} />
      {Object.keys(d.draft).map((k) => (
        <Row id={"draft-" + k} key={k} icon="note" run={() => go("draft/" + k)}>
          Brouillon · {names[k] || k}
        </Row>
      ))}
      <details>
        <summary>Historique de production</summary>
        {Object.entries(d.steps).map(([k, v]) => (
          <p key={k}>
            {names[k] || k} ·{" "}
            {v.obsolete ? "obsolète" : v.fait ? "terminé" : "non terminé"}
          </p>
        ))}
        {d.jobs.map((j, i) => (
          <details key={i}>
            <summary>
              {j.stepTitle} · {date(j.createdAt)} ·{" "}
              {j.status === "completed" ? "terminé" : "échec"}
            </summary>
            {j.text && <p className="mine">{j.text}</p>}
          </details>
        ))}
      </details>
    </>
  );
}
export function Heritage({
  route,
  leave,
  exit,
}: {
  route?: string;
  leave?: () => void;
  exit?: () => void;
}) {
  const [book, set] = useState<Book | null>();

  useEffect(() => {
    const c = new AbortController();
    void fetch(endpoint, {
      cache: "no-store",
      redirect: "error",
      headers: { "X-Ilm": "2" },
      signal: c.signal,
    })
      .then(async (r) => {
        if (r.status === 404) return;
        if (!r.ok) throw Error();
        const v = await read<Book>(await r.json(), c.signal);
        if (!c.signal.aborted) set(v);
      })
      .catch(() => {
        if (!c.signal.aborted) set(null);
      });
    return () => c.abort();
  }, []);
  function list() {
    if (book === null) return failure();
    if (!book) return null;
    return (
      <Group title="Cours de la V1" extra={<a href="#v1/words">Vocabulaire</a>}>
        {book.modules.map((m, i) => (
          <Row
            cover={i + 1}
            key={m.key}
            id={"v1-module-" + i}
            desc={
              m.teacher +
              " · " +
              book.courses.filter((c) => c.module === m.key).length +
              " séances"
            }
            run={() => {
              location.hash = "v1/" + m.key;
            }}
          >
            {m.name}
          </Row>
        ))}
      </Group>
    );
  }
  function page(route: string) {
    if (book === null) return failure();
    if (!book) return <Meta>Ouverture des archives…</Meta>;
    const [, id, part, sub] = route.split("/");
    const c = book.courses.find((x) => x.key === id);
    const m = book.modules.find((x) => x.key === (c?.module || id));
    const back = () => {
      if (c)
        location.hash =
          "v1/" +
          (part
            ? c.key + (sub && part.length === 64 ? "/" + part : "")
            : c.module);
      else {
        leave?.();
        exit?.();
      }
    };
    return (
      <div key={route} className="heritage study">
        <Back run={back} />
        <div className="cap">Bibliothèque · Supports préservés</div>
        {id === "review" ? (
          <FileView<Term[]> file={book.lexicon}>
            {(words) => <Review words={words} book={book} />}
          </FileView>
        ) : id === "notebook" ? (
          <>
            <h1>Carnet des anciens cours</h1>
            <Progress />
            <Notebook book={book} />
          </>
        ) : id === "index" || id === "unknown" ? (
          <>
            {id === "unknown" && (
              <Meta>
                Ce lien ancien n’a pas de correspondance exacte. Choisissez un
                module.
              </Meta>
            )}
            <h1>Bibliothèque</h1>
            {list()}
          </>
        ) : id === "words" ? (
          <>
            <h1>Vocabulaire</h1>
            <a href="#v1/review">Réviser le lexique</a>
            {book.revision && (
              <Meta>
                Révision V1 · Position {Number(book.revision.index) + 1} ·{" "}
                {book.revision.flipped ? "verso" : "recto"}
              </Meta>
            )}
            <FileView<Term[]> file={book.lexicon}>
              {(words) => <Dictionary words={words} book={book} />}
            </FileView>
          </>
        ) : c ? (
          <FileView<Details> file={c.file}>
            {(d) => <Reader book={book} c={c} d={d} part={part} sub={sub} />}
          </FileView>
        ) : m ? (
          <>
            <h1>{m.name}</h1>
            <Meta>{m.teacher}</Meta>
            <Group title="Séances">
              {book.courses
                .filter((x) => x.module === m.key)
                .map((x, i) => (
                  <Row
                    key={x.key}
                    id={"v1-course-" + i}
                    icon="book"
                    desc={[
                      date(x.date),
                      x.supports + " supports",
                      x.images ? x.images + " images" : "",
                      x.audio ? "Audio" : "",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                    run={() => {
                      location.hash = "v1/" + x.key;
                    }}
                  >
                    {x.name}
                  </Row>
                ))}
            </Group>
          </>
        ) : (
          failure()
        )}
      </div>
    );
  }
  return route ? <StudyProvider>{page(route)}</StudyProvider> : list();
}
