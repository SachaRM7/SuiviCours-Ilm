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
  if (!f || !canOpen(c, kind, part)) return <Meta>Passage indisponible.</Meta>;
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
      La définition <Arabic>{l.term}</Arabic>
    </Row>
  );
  const limit = () =>
    s.show(
      "Extrait autonome",
      <Meta>
        Seule la partie 2 peut être étudiée. L’attribution d’un autre passage
        reste ambiguë.
      </Meta>,
    );
  return (
    <>
      <div className="tools">
        <Tool id={id("back")} label="Retour" icon="back" run={n.back} />
        <span>
          {c.partial && local ? "Extrait" : names[kind]} · v{l.version}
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
          label="Favoris · indisponibles"
          icon="tag"
          run={() => s.unavailable("Favoris")}
        />
        <Tool
          id={id("write")}
          label="Annotations · indisponibles"
          icon="pen"
          run={() => s.unavailable("Annotations")}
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
                    {c.current} est distincte. La comparaison n’est pas
                    disponible dans cette tranche.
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
              Partie 2 uniquement
            </span>
            <Button id={id("limits")} run={limit}>
              Limites
            </Button>
          </div>
        )}
        <div className="cap">
          {local ? "Partie 0" + part + " / 03 · " : ""}
          {label(c)}
        </div>
        <h1>
          {local
            ? f.title
            : kind === "summary"
              ? "Organiser les connaissances"
              : l.title}
        </h1>
        <div className="prose">
          {local ? (
            <>
              <p>{f.paragraphs[0]}</p>
              {part === 1 && <h2>Trois repères</h2>}
              {f.arabic && (
                <div className="ar">
                  <Arabic>{f.arabic}</Arabic>
                </div>
              )}
              {f.paragraphs[1] && (
                <p>
                  <Bilingual text={f.paragraphs[1]} />
                </p>
              )}
              {part === 2 && (
                <>
                  {term}
                  <h2>Du général au particulier</h2>
                </>
              )}
              {f.paragraphs.slice(2).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </>
          ) : kind === "summary" ? (
            <>
              <p>{l.definition} Un exemple en illustre un cas particulier.</p>
              {term}
            </>
          ) : (
            <>
              <h2>
                Notion · <Arabic>المفهوم</Arabic>
              </h2>
              <p>Ce que l’on cherche à comprendre.</p>
              <h2>
                Définition · <Arabic>{l.term}</Arabic>
              </h2>
              <p>{l.definition}</p>
              <h2>
                Exemple · <Arabic>المثال</Arabic>
              </h2>
              <p>Un cas particulier qui illustre une notion.</p>
            </>
          )}
        </div>
        <Meta>
          {local
            ? "Enseignement du professeur · Texte structuré"
            : "Support dérivé de l’enseignement du professeur"}{" "}
          · {label(c)}
        </Meta>
        <div className="actions">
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
      <h1>Définition</h1>
      <p className="lead">{l.definition}</p>
      <Meta>Sens dans cette séance · Enseignement du professeur</Meta>
      <Group title="Autres occurrences">
        <Meta>
          <Arabic>التَّعْرِيفُ</Arabic> · at-taʿrīf · Même sens, autre graphie.
        </Meta>
        <Row
          id="read-again"
          cover={3}
          desc="Les mots du cours · Aperçu indisponible"
          run={() => s.unavailable("Une définition en contexte")}
        >
          Une définition en contexte
        </Row>
      </Group>
      <Group title="Origine">
        <Row
          id="source"
          icon="book"
          desc="Texte structuré · Partie 2"
          run={() => s.nav.go({ sf: 5, part: 2, kind: "course" })}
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
