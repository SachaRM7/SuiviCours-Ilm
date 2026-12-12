import { Fragment } from "react";
import { get, ref, bookId } from "./corpus";
import { useState, type CSSProperties } from "react";
import { canOpen } from "./domain";
import { Arabic, Button, Group, Icon, Meta, Row, Tool } from "./ui";
import { label, type Study } from "./study";
import type { Page } from "./navigation";
import { useHandle } from "./motion";

function Bilingual({ text }: { text: string }) {
  return text
    .split(/([\u0600-\u06ff]+)/)
    .map((part, i) => (i % 2 ? <Arabic key={i}>{part}</Arabic> : part));
}
function Find({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<HTMLElement[]>();
  function lookup() {
    const normalize = (text: string) =>
      text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
    const term = normalize(q);
    setHits(
      [
        ...document.querySelectorAll<HTMLElement>(
          "main:not(.split) .prose p, main:not(.split) .prose .ar",
        ),
      ].filter((el) => term && normalize(el.innerText).includes(term)),
    );
  }
  return (
    <>
      <label>
        Mot ou expression
        <input
          dir="auto"
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setHits(undefined);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) lookup();
          }}
        />
      </label>
      <Button id="lookup" icon="find" run={lookup}>
        Rechercher
      </Button>
      {hits?.length === 0 && (
        <p role="status">
          Aucun passage correspondant dans la partie affichée.
        </p>
      )}
      {hits?.map((el, i) => (
        <Row
          key={i}
          id={"match-" + i}
          icon="find"
          run={() => {
            close();
            requestAnimationFrame(() => {
              el.tabIndex = -1;
              el.focus();
              el.scrollIntoView({ block: "center" });
            });
          }}
        >
          <Bilingual text={el.innerText} />
        </Row>
      ))}
    </>
  );
}
export function Reader({
  study: s,
  page,
  size,
  resize,
  passive = false,
}: {
  study: Study;
  page: Page;
  size: number | undefined;
  resize: (n: number) => void;
  passive?: boolean;
}) {
  const { data: c, nav: n } = s,
    l = c.lesson;
  const { kind = "course", part = 2 } = page;
  const f = l.fragments.find((p) => p.part === part);
  const r = get(s.book, kind, part);
  const anchor = ref(s.book, kind, part);
  if (!r || !f || !canOpen(c, kind, part))
    return <Meta>Passage indisponible.</Meta>;
  const names = {
    course: "Cours complet",
    summary: "Synthèse",
    sheet: "Fiche",
  };
  const local = kind === "course";
  function jump(part: number) {
    s.close();
    n.go({ sf: 5, kind: "course", part });
  }
  const id = (name: string) => (passive ? "context-" + name : name);
  const toc = () =>
    s.show(
      "Dans le cours",
      <>
        {l.fragments.map((p) => (
          <Row
            key={p.part}
            id={"part" + p.part}
            desc={"Partie " + p.part}
            icon="book"
            run={() => jump(p.part)}
          >
            {p.title}
          </Row>
        ))}
        <Row
          id="supports"
          icon="stack"
          desc="Sommaire de séance"
          run={() => {
            s.close();
            n.go({ sf: 4 });
          }}
        >
          Changer de support
        </Row>
      </>,
      "M07",
    );
  const type = () =>
    s.show(
      "Taille de lecture",
      <div className="actions">
        {[18, 20, 24, 30].map((v) => (
          <Button
            id={"size" + v}
            key={v}
            run={() => {
              resize(v);
              s.close();
            }}
          >
            {v} px
          </Button>
        ))}
      </div>,
    );
  const term = canOpen(c, "term", 2) && (
    <Row
      id={id("term")}
      icon="compass"
      desc="Approfondir le terme et son origine"
      run={() => n.go({ sf: 8 }, "M04")}
    >
      {get(s.book, "term")?.body[1].split(" · ")[0]} <Arabic>{l.term}</Arabic>
    </Row>
  );
  const limit = () =>
    s.show(
      "Extrait autonome",
      <Meta>
        {s.model.offline
          ? "Seules les parties conservées et leurs dépendances sont disponibles."
          : l.id.professor === "T"
            ? "Seuls les passages autonomes et autorisés sont disponibles. La condition inaudible est écartée."
            : "Seule la partie 2 peut être étudiée. L’attribution d’un autre passage reste ambiguë."}
      </Meta>,
    );
  return (
    <>
      <div
        className="tools"
        onMouseDown={(e) => {
          if ((e.target as Element).closest("#fav,#write")) e.preventDefault();
        }}
      >
        <Tool id={id("back")} label="Retour" icon="back" run={n.back} />
        <span>
          {c.partial && local ? "Extrait" : names[kind]} · v{r.revision}
        </span>
        <Tool
          id={id("toc")}
          label="Sommaire et supports"
          icon="list"
          run={toc}
        />
        <Button
          id={id("type")}
          label="Taille de lecture"
          cls="square"
          run={type}
        >
          Aa
        </Button>
        <Tool
          id={id("find")}
          label="Chercher ici"
          icon="find"
          run={() =>
            s.show("Dans cette partie", <Find close={s.close} />, "M08")
          }
        />
        <Tool
          id={id("fav")}
          label="Ajouter ou retirer le favori"
          icon="tag"
          run={() => s.edit(r, "favorite")}
        />
        <Tool
          id={id("write")}
          label="Annoter ou surligner"
          icon="pen"
          run={() => s.edit(r, "note")}
        />
      </div>
      <article
        data-sized={size ? true : undefined}
        style={{ "--size": (size ?? 20) + "px" } as CSSProperties}
      >
        {l.version < c.current && (
          <div className="marginNote">
            <Icon name="time" />
            <span>
              <b>Lecture v{l.version}</b> · v{c.current} disponible
            </span>
            <Button
              id={id("versions")}
              run={() =>
                s.show(
                  "Versions",
                  <Meta>
                    Vous consultez la v{l.version}. La version actuelle v
                    {c.current} est distincte. Retrouvez les deux textes dans
                    Original et versions.
                  </Meta>,
                  "M19",
                )
              }
            >
              Versions
            </Button>
          </div>
        )}
        {c.partial && (
          <div className="marginNote">
            <span>
              <b>Extrait autonome · v{l.version}</b>
              <br />
              Parties disponibles · {l.fragments.map((p) => p.part).join(", ")}
            </span>
            <Button id={id("limits")} run={limit}>
              Limites
            </Button>
          </div>
        )}
        <div className="cap">
          {local ? "Partie 0" + part + " / 0" + l.partCount + " · " : ""}
          {label(c)}
        </div>
        <h1>{r.title}</h1>
        <div className="prose">
          {r.body.map((t, i) => {
            const quotes = s.entries
              .filter(
                (x) =>
                  x.value.kind === "highlight" && x.value.anchor === anchor,
              )
              .map((x) => x.value.quote);
            const ranges = quotes
              .map((q) => [t.indexOf(q), t.indexOf(q) + q.length])
              .filter(([a]) => a !== -1);
            const boundaries = [
              ...new Set([0, ...ranges.flat(), t.length]),
            ].sort((a, b) => a - b);
            const content = boundaries.slice(0, -1).map((a, j) => {
              const segment = t.slice(a, boundaries[j + 1]);
              const piece =
                t === f.arabic ? segment : <Bilingual text={segment} />;
              return ranges.some(([from, to]) => a >= from && a < to) ? (
                <mark key={a}>{piece}</mark>
              ) : (
                <Fragment key={a}>{piece}</Fragment>
              );
            });
            return (
              <Fragment key={i}>
                {local && part === 2 && i === 3 && (
                  <>
                    {term}
                    <h2>Du général au particulier</h2>
                  </>
                )}
                {local && part === 1 && i === 1 && <h2>Trois repères</h2>}
                {t === f.arabic ? (
                  <div className="ar">
                    <Arabic>{content}</Arabic>
                  </div>
                ) : (
                  <p>{content}</p>
                )}
              </Fragment>
            );
          })}
          {(!local || r.body.length <= 3) && part === 2 && term}
        </div>
        <Meta>
          {local
            ? l.id.professor === "T" && part === 3
              ? "Parole rapportée · auteur inconnu"
              : "Enseignement du professeur · Texte structuré"
            : "Support dérivé de l’enseignement du professeur"}{" "}
          · {label(c)}
        </Meta>
        <div className="actions">
          {l.id.professor === "T" && (
            <Button
              id={id("go-delivery")}
              cls="primary"
              run={() => n.go({ sf: 4 })}
            >
              Étudier cette séance
            </Button>
          )}
          {l.id.course === "atelier" && (
            <Button
              id={id("study-block")}
              cls="primary"
              run={() =>
                n.go({
                  sf: 15,
                  unit: (["rectangle", "aire", "lexique", "arbre"] as const)[
                    part - 1
                  ],
                })
              }
            >
              Étudier ce passage
            </Button>
          )}
          <Button
            id={id("keep")}
            retainSelection
            icon="note"
            run={() => s.edit(r, "knowledge")}
          >
            Conserver le passage
          </Button>
          <Button
            id={id("history")}
            icon="time"
            run={() => n.go({ sf: 6, part })}
          >
            Original et versions
          </Button>
          <Button
            id={id("print")}
            icon="down"
            run={() => n.go({ sf: 24, anchor, part })}
          >
            Exporter
          </Button>
          <Button id={id("session")} icon="book" run={() => n.go({ sf: 4 })}>
            Sommaire de séance
          </Button>
          {local && l.fragments.some((p) => p.part === part - 1) && (
            <Button id={id("prev")} icon="back" run={() => jump(part - 1)}>
              Précédent
            </Button>
          )}
          {local && l.fragments.some((p) => p.part === part + 1) && (
            <Button id={id("next")} cls="primary" run={() => jump(part + 1)}>
              Partie suivante
            </Button>
          )}
        </div>
      </article>
    </>
  );
}
export function Detail({ study: s }: { study: Study }) {
  const handle = useHandle(s.nav.back);
  const l = s.data.lesson;
  return (
    <div className="detail">
      <button id="back" className="back" {...handle}>
        <Icon name="back" />
        Retour au contexte
      </button>
      <div className="cap">Vocabulaire · {label(s.data)}</div>
      <div className="word">
        <Arabic>{l.term}</Arabic>
      </div>
      <h1>
        {l.term === "التعريف"
          ? "Définition"
          : get(s.book, "term")?.body[1].split(" · ")[0]}
      </h1>
      <p className="lead">{l.definition}</p>
      <Meta>Sens dans cette séance · Enseignement du professeur</Meta>
      {l.id.professor === "T" && (
        <Group title="Contrôle documentaire fictif">
          <Meta>
            Aucune référence fournie par le professeur. Attribution du passage 3
            inconnue. La règle ambiguë reste écartée.
          </Meta>
          <Meta>
            Essais T05 indépendants du cours · recherche sans résultat, panne,
            passage non consulté puis texte seul avec avis divergent. Aucune
            preuve transférée. Les ajouts exigeant une preuve restent suspendus.
          </Meta>
        </Group>
      )}
      <Group title="Autres occurrences">
        <Meta>{get(s.book, "term")?.body[1]}</Meta>
        {s.model.data.books
          .filter(
            (e) =>
              e.id.course !== l.id.course && get(e, "term")?.title === l.term,
          )
          .map((e, i) => (
            <Row
              key={bookId(e)}
              id={"occurrence" + i}
              cover={3}
              desc={"Séance " + e.number + " · v" + e.version}
              run={() => s.nav.go({ sf: 8, book: bookId(e) })}
            >
              {e.title}
            </Row>
          ))}
      </Group>
      <Button
        id="keep"
        icon="note"
        run={() => s.edit(get(s.book, "term")!, "knowledge")}
      >
        Conserver dans le carnet
      </Button>
      <Group title="Origine">
        <Row
          id="source"
          icon="book"
          desc={"Texte structuré · Partie " + (l.id.professor === "T" ? 1 : 2)}
          run={() =>
            s.nav.go({
              sf: 5,
              part: l.id.professor === "T" ? 1 : 2,
              kind: "course",
            })
          }
        >
          {l.title}
        </Row>
        <Meta>
          {l.reference === "unspecified"
            ? "Référence externe non précisée. Cela ne remet pas en cause la restitution du cours."
            : "Référence externe non vérifiée."}
        </Meta>
      </Group>
    </div>
  );
}
