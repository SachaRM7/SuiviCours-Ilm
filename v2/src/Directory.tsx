import { useState } from "react";
import { Back, Button, Cover, Group, Meta, Notice, Row, Arabic } from "./ui";
import {
  bookId,
  byAnchor,
  get,
  kinds,
  lookup,
  names,
  normalize,
  ref,
  type Edition,
  type Family,
  type Resource,
} from "./corpus";
import { label, type Study } from "./study";
function visit(s: Study, e: Edition, r: Resource) {
  const book = bookId(e),
    part = r.part;
  switch (r.kind) {
    case "original":
      return s.nav.go({ sf: 6, book, part });
    case "term":
      return s.nav.go({ sf: 8, book, part }, "M04");
    case "image":
      return s.nav.go({ sf: 7, book });
    case "recall":
      return;
    default:
      return s.nav.go({ sf: 5, book, part, kind: r.kind });
  }
}
export function Directory({ s }: { s: Study }) {
  const n = s.nav,
    p = n.page,
    lex = p.sf === 10;
  const [q, set] = useState(p.q ?? "");
  const [scope, choose] = useState(p.scope ?? "");
  const data = s.model.data;
  const sample = lookup(data, "", "term").find(
    (x) => x.e.version === x.e.current,
  )?.r;
  const matches = lookup(data, q, lex ? "term" : undefined).filter(({ e }) =>
    lex ? e.current === e.version || s.model.offline : true,
  );
  const personal = s.entries.filter(
    (x) =>
      !["attempt", "practice"].includes(x.value.kind) &&
      normalize(x.value.quote + " " + x.value.text).includes(normalize(q)),
  );
  return (
    <>
      {!lex && <Back run={n.back} />}
      <div className="title">
        <div className="cap">
          {lex ? "Lexique global" : "Bibliothèque · Toutes les natures"}
        </div>
        <h1>{lex ? "Vocabulaire" : "Rechercher"}</h1>
      </div>
      {lex && (
        <Row
          id="global"
          icon="find"
          desc="Arabe, français, translittération"
          run={() => n.go({ sf: 9, q })}
        >
          Rechercher dans le corpus
        </Row>
      )}
      <label>
        Mot, sujet ou terme arabe
        <input
          id="query"
          type="search"
          dir="auto"
          value={q}
          onChange={(e) => {
            set(e.target.value);
            n.query(e.target.value, scope);
          }}
        />
      </label>
      {!lex && (
        <label>
          Filtrer les résultats
          <select
            id="nature"
            value={scope}
            onChange={(e) => {
              choose(e.target.value);
              n.query(q, e.target.value);
            }}
          >
            <option value="">Tout le corpus</option>
            {kinds
              .filter((k) => k !== "recall")
              .map((k) => (
                <option key={k} value={k}>
                  {names[k]}
                </option>
              ))}
            <option value="personal">Carnet</option>
          </select>
        </label>
      )}
      {!q && !lex ? (
        <Group title="Suggestions">
          {sample ? (
            <Row
              id="sample"
              icon="find"
              desc={sample.body[1]}
              run={() => {
                set(sample.title);
                choose("term");
                n.query(sample.title, "term");
              }}
            >
              <Arabic>{sample.title}</Arabic>
            </Row>
          ) : (
            <Meta>Aucun terme disponible.</Meta>
          )}
        </Group>
      ) : (
        <>
          {(
            [
              "term",
              "course",
              "summary",
              "sheet",
              "original",
              "image",
            ] as Family[]
          ).map((k) => {
            const hits = matches.filter((x) => x.r.kind === k);
            if (!hits.length || (scope && scope !== k)) return null;
            return (
              <Group title={names[k] + " · " + hits.length} key={k}>
                {hits.map(({ e, r }, i) => (
                  <Row
                    key={i}
                    id={"hit-" + k + i}
                    icon={k === "term" ? "lang" : "book"}
                    desc={
                      e.title +
                      " · Partie " +
                      r.part +
                      " · v" +
                      r.revision +
                      " · cours v" +
                      e.version
                    }
                    run={() => visit(s, e, r)}
                  >
                    {k === "term" ? (
                      <>
                        <Arabic>{r.title}</Arabic> · {r.body[1]}
                      </>
                    ) : (
                      r.title
                    )}
                  </Row>
                ))}
              </Group>
            );
          })}
          {!lex && personal.length > 0 && (!scope || scope === "personal") && (
            <Group title="Carnet">
              {personal.map((x) => (
                <Row
                  key={x.id}
                  id={"hit-" + x.id}
                  icon="note"
                  desc={x.value.text}
                  run={() => {
                    const match = byAnchor(data, x.value.anchor);
                    if (match) visit(s, match.e, match.r);
                  }}
                >
                  {x.value.quote}
                </Row>
              ))}
            </Group>
          )}
          {!matches.some(({ r }) => !scope || r.kind === scope) &&
            (lex || !personal.length || (scope && scope !== "personal")) && (
              <Meta>Aucun résultat dans les ressources accessibles.</Meta>
            )}
        </>
      )}
    </>
  );
}
export function Versions({ s }: { s: Study }) {
  const e = s.book,
    n = s.nav,
    part = n.page.part ?? 2;
  const versions = s.model.data.books.filter(
    (b) =>
      b.id.course === e.id.course &&
      b.id.module === e.id.module &&
      b.id.professor === e.id.professor &&
      b.id.source === e.id.source,
  );
  const raw = get(e, "original", part);
  return (
    <>
      <Back run={n.back} />
      <div className="title">
        <div className="cap">
          {label(s.data)} · {e.title}
        </div>
        <h1>Original et versions</h1>
      </div>
      <Group title="Transcription originale">
        <div className="actions">
          {e.items
            .filter((r) => r.kind === "original")
            .map((r) => (
              <Button
                key={r.part}
                id={"original" + r.part}
                run={() => visit(s, e, r)}
              >
                Partie {r.part}
              </Button>
            ))}
        </div>
        {raw ? (
          <>
            <Meta>
              Source {e.id.source} · v{raw.revision} · Partie {part} · Texte
              fictif conservé
            </Meta>
            <blockquote className="origin">
              {raw.body.map((t, i) => (
                <p key={i} dir="auto">
                  {t}
                </p>
              ))}
            </blockquote>
            <Button
              id="raw-print"
              icon="down"
              run={() => s.nav.go({ sf: 24, anchor: ref(e, "original", part) })}
            >
              Exporter l’original
            </Button>
          </>
        ) : (
          <Meta>Partie indisponible.</Meta>
        )}
      </Group>
      <Group title="Comparer le passage">
        {versions.map((b) => {
          const r = get(b, "course", part);
          return (
            r && (
              <Row
                key={b.version}
                id={"version" + b.version}
                icon="book"
                desc={r.body[0]}
                run={() => visit(s, b, r)}
              >
                Texte structuré · v{r.revision}
                {b.version === e.version ? " · Consultation actuelle" : ""}
              </Row>
            )
          );
        })}
      </Group>
      <Group title="Supports liés">
        {e.items
          .filter((r) => !["original", "course", "recall"].includes(r.kind))
          .map((r) => (
            <Row
              id={"linked-" + r.kind}
              key={r.kind}
              icon="stack"
              desc={
                "Cours v" +
                e.version +
                " · " +
                r.parents.length +
                " dépendance(s)"
              }
              run={() => visit(s, e, r)}
            >
              {names[r.kind]} · v{r.revision}
            </Row>
          ))}
      </Group>
    </>
  );
}
export function Graphic({ s }: { s: Study }) {
  const r = get(s.book, "image");
  const [zoom, set] = useState(false);
  return (
    <>
      <Back run={s.nav.back} />
      {r ? (
        <>
          <div className="title">
            <div className="cap">
              {label(s.data)} · Support dérivé v{r.revision}
            </div>
            <h1>{r.title}</h1>
            <Meta>Relations du cours · Partie {r.part}</Meta>
          </div>
          <Diagram edition={s.book} r={r} zoom={zoom} />
          {s.book.number === 4 && (
            <Button id="enlarge" icon="find" run={() => set(!zoom)}>
              {zoom ? "Réduire" : "Agrandir"}
            </Button>
          )}
          <Group title="Version textuelle">
            <p>{r.body.join(" · ")}</p>
          </Group>
          <Button
            id="origin"
            icon="book"
            run={() => s.nav.go({ sf: 5, part: 2, kind: "course" })}
          >
            Revenir au passage
          </Button>
          <Button
            id="print"
            icon="down"
            run={() => s.nav.go({ sf: 24, anchor: ref(s.book, "image") })}
          >
            Exporter
          </Button>
        </>
      ) : (
        <Notice title="Schéma indisponible">
          Les dépendances ne sont pas toutes accessibles.
        </Notice>
      )}
    </>
  );
}

export function Diagram({
  edition,
  r,
  zoom = false,
}: {
  edition: Edition;
  r: Resource;
  zoom?: boolean;
}) {
  return edition.number === 4 ? (
    <div
      className={zoom ? "mapWindow" : ""}
      role="region"
      aria-label="Schéma de consultation"
      tabIndex={zoom ? 0 : undefined}
    >
      <figure className={zoom ? "tree large" : "tree"}>
        <figcaption>
          Notion <Arabic>المفهوم</Arabic>
        </figcaption>
        <div>
          <span>
            Son sens est précisé par<b>La définition</b>
            <Arabic>{r.body[0]}</Arabic>
          </span>
          <span>
            Elle est illustrée par<b>Un exemple</b>
            <Arabic>المثال</Arabic>
          </span>
        </div>
      </figure>
    </div>
  ) : (
    <figure className="map" aria-label="Schéma de consultation">
      <Cover num={0} />
      <Arabic>{r.body[0]}</Arabic>
      <span>↓</span>
      <strong>{r.body[1]}</strong>
      <p>{r.body[2]}</p>
    </figure>
  );
}
