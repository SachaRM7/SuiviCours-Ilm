import { bookId, get, names } from "./corpus";
import { Entrance } from "./Workshop";
import { useState } from "react";
import { canOpen, type Module } from "./domain";
import { Back, Button, Cover, Group, Icon, Meta, Notice, Row } from "./ui";
import { label, type Study } from "./study";
import type { Kind } from "./navigation";

function Picker({
  onApply,
  modules,
  filters,
}: {
  onApply: (f: string[]) => void;
  modules: Module[];
  filters: string[];
}) {
  const [group, setGroup] = useState(filters[0]),
    [subject, setSubject] = useState(filters[1]);
  return (
    <>
      <label>
        Professeur
        <select value={group} onChange={(e) => setGroup(e.target.value)}>
          <option value="">Tous</option>
          {[...new Set(modules.map((m) => m.group))].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Discipline
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Toutes</option>
          {[...new Set(modules.map((m) => m.subject))].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <Button id="apply" cls="primary" run={() => onApply([group, subject])}>
        Appliquer
      </Button>
    </>
  );
}
export function Library({
  study: s,
  filters,
  setFilters,
}: {
  study: Study;
  filters: string[];
  setFilters: (f: string[]) => void;
}) {
  const { modules } = s.data;
  const matches = modules.filter(
    (m) =>
      (!filters[0] || filters[0] === m.group) &&
      (!filters[1] || filters[1] === m.subject),
  );
  return (
    <>
      <div className="title">
        <div className="cap">Bibliothèque</div>
        <h1>Cours</h1>
      </div>
      <div className="actions">
        <Button
          id="filter"
          icon="tuning"
          run={() =>
            s.show(
              "Filtrer les modules",
              <Picker
                modules={modules}
                filters={filters}
                onApply={(f) => {
                  setFilters(f);
                  s.close();
                }}
              />,
            )
          }
        >
          Filtrer
        </Button>
        <Button id="local" icon="down" run={() => s.nav.go({ sf: 22 })}>
          Hors ligne
        </Button>
      </div>
      {["En cours", "À venir", "Terminés"].map((t, i) => {
        const items = matches.filter((m) => m.state === i);
        return (
          items.length > 0 && (
            <Group key={i} title={t}>
              {items.map((m) => (
                <Row
                  cls="module"
                  id={m.id}
                  key={m.id}
                  cover={m.cover}
                  desc={m.description}
                  run={() => s.nav.go({ sf: 3, module: m.id })}
                >
                  {m.title}
                </Row>
              ))}
            </Group>
          )
        );
      })}
      {!matches.length && <Meta>Aucun module avec ces filtres.</Meta>}
      {filters.some(Boolean) && (
        <Button id="clear" icon="close" run={() => setFilters(["", ""])}>
          Effacer les filtres
        </Button>
      )}
    </>
  );
}
export function ModuleView({ study: s }: { study: Study }) {
  const m = s.data.modules.find((m) => m.id === s.nav.page.module)!;
  return (
    <>
      <Back run={s.nav.back} />
      <div className="opening">
        <div>
          <div className="cap">
            {["Module en cours", "Module à venir", "Archives"][m.state]}
          </div>
          <h1>{m.title}</h1>
          <Meta>
            {m.subject} · {m.group}
          </Meta>
        </div>
        <Cover num={m.cover} />
      </div>
      <div className="pair">
        <div>
          {m.state === 1 ? (
            <Notice title={m.description}>
              Aucun support avant la première séance.
            </Notice>
          ) : (
            <Group title={s.nav.page.rayon ?? "Séances"}>
              {s.model.data.books
                .filter(
                  (e) =>
                    e.id.module === m.id &&
                    (e.version === e.current || s.model.offline),
                )
                .map((e, i) => {
                  const ray = s.nav.page.rayon;
                  const kind =
                    ray === "syntheses"
                      ? "summary"
                      : ray === "fiches"
                        ? "sheet"
                        : ray === "images"
                          ? "image"
                          : "course";
                  const r = get(e, kind);
                  return (
                    <Row
                      key={bookId(e)}
                      id={i ? "previous-" + i : "session"}
                      cover={i % 7}
                      desc={
                        String(e.number).padStart(2, "0") +
                        " · " +
                        e.date +
                        " · " +
                        (!r
                          ? "Accès limité"
                          : e.items.filter((x) => x.kind === "course").length <
                              e.count
                            ? "Extrait autonome"
                            : "Supports disponibles")
                      }
                      run={() => {
                        const book = bookId(e);
                        if (!ray) return s.nav.go({ sf: 4, book });
                        if (!r) return s.unavailable(ray);
                        if (kind === "image") return s.nav.go({ sf: 7, book });
                        s.nav.go({ sf: 5, book, part: 2, kind });
                      }}
                    >
                      {e.title}
                    </Row>
                  );
                })}
              {!s.model.data.books.some((e) => e.id.module === m.id) && (
                <Meta>Aucune copie de ce module.</Meta>
              )}
            </Group>
          )}
          <Button
            id="copies"
            icon="down"
            run={() => s.nav.go({ sf: 22, module: m.id })}
          >
            Copies du module
          </Button>
        </div>
        {m.id === "module-0" && (
          <aside>
            <Group title="À venir">
              <Notice title="Mardi 15 décembre à 18 h" icon="cal">
                Heure de Paris · Séance 05 déplacée du 14 décembre.
              </Notice>
              <Row
                id="prepare"
                icon="book"
                desc="Dernier support accessible"
                run={() => {
                  const available = s.model.data.books.find(
                    (e) => e.id.module === m.id && get(e, "course"),
                  );
                  if (available) s.nav.go({ sf: 4, book: bookId(available) });
                  else s.unavailable("Préparation");
                }}
              >
                Préparer la séance
              </Row>
            </Group>
          </aside>
        )}
      </div>
    </>
  );
}
export function Home({ study: s }: { study: Study }) {
  const { lesson: l, modules } = s.data;
  const { go, reading } = s.nav;
  const module = modules.find((m) => m.id === l.id.module)!;
  const part = reading?.part ?? 2,
    kind = reading?.kind ?? "course";
  const book = bookId(s.book);
  const ready =
    (!reading?.book || reading.book === book) && canOpen(s.data, kind, part);
  const made = l.id.professor === "T";
  const prepare = () => go({ sf: 3, module: made ? l.id.module : "module-0" });
  const open = (kind: Kind) => go({ sf: 5, book, kind, part: 2 });
  const current = l.fragments.find((p) => p.part === part);
  const title =
    kind === "summary"
      ? get(s.book, "summary")?.title
      : kind === "sheet"
        ? get(s.book, "sheet")?.title
        : part === 2
          ? l.title
          : current?.title;
  const recall = canOpen(s.data, "recall", 2),
    summary = canOpen(s.data, "summary", 2);
  return (
    <>
      <div className="day">
        <h1>Aujourd’hui</h1>
        <div className="date">
          <Icon name="cal" />
          <span>Samedi 12 décembre 2026</span>
          <time dateTime="2026-12-12">12 déc. 2026</time>
        </div>
      </div>
      <section className="hero">
        <div className="panorama" />
        <div className="heroText">
          <div className="cap">
            <Icon name="tag" />
            {ready ? "Reprendre" : "À consulter"} · {module.title}
          </div>
          <h1>
            {ready
              ? title
              : s.model.offline
                ? "Copie partielle"
                : "Publication suspendue"}
          </h1>
          <p>
            {ready
              ? (s.data.partial ? "Extrait · " : "") +
                "Séance " +
                String(s.book.number).padStart(2, "0") +
                " · Partie " +
                part +
                " · v" +
                l.version
              : "Le contexte nécessaire est incomplet."}
          </p>
          <div className="actions">
            {ready && (
              <Button
                id="resume"
                cls="primary"
                run={() =>
                  go({ book, ...(reading ?? { sf: 5, part, kind }) }, "M02")
                }
              >
                <span>
                  Reprendre<span> la lecture</span>
                </span>
              </Button>
            )}
            <Button id="session" icon="book" run={() => go({ sf: 4, book })}>
              La séance
            </Button>
          </div>
        </div>
      </section>
      <div className="quick">
        <Button
          id="review"
          cls="shortcut"
          icon="cards"
          run={recall ? s.start : () => s.nav.tab(16)}
        >
          <b>Réviser</b>
          <small>
            {recall
              ? made
                ? "Calcul de l’aire"
                : "Distinctions"
              : "Indisponible"}
          </small>
        </Button>
        <Button id="prepare" cls="shortcut" icon="cal" run={prepare}>
          <b>Préparer</b>
          <small>{made ? "Le module" : "15 déc. · 18 h"}</small>
        </Button>
        <Button
          id="discover"
          cls="shortcut"
          icon="page"
          run={summary ? () => open("summary") : () => go({ sf: 4, book })}
        >
          <b>Découvrir</b>
          <small>{summary ? "Synthèse" : "La séance"}</small>
        </Button>
      </div>
      <div className="pair">
        <div>
          <Group
            title="Derniers supports"
            extra={
              <Button id="all" run={() => s.nav.tab(2, true)}>
                Tous les cours <Icon name="arr" />
              </Button>
            }
          >
            {summary ? (
              <Row
                id="summary"
                cover={1}
                desc={"Synthèse · " + module.title}
                run={() => open("summary")}
              >
                {get(s.book, "summary")?.title}
              </Row>
            ) : (
              <Meta>Aucun dérivé disponible pour cette version.</Meta>
            )}
            {get(s.book, "image") && (made || !s.data.partial) && (
              <Row
                id="graph"
                cover={0}
                desc="Schéma · Support dérivé"
                run={() => s.nav.go({ sf: 7, book: bookId(s.book) })}
              >
                {get(s.book, "image")?.title}
              </Row>
            )}
            {canOpen(s.data, "sheet", 2) && (
              <Row
                id="sheet"
                cover={2}
                desc={"Fiche · Séance " + s.book.number}
                run={() => open("sheet")}
              >
                {get(s.book, "sheet")?.title}
              </Row>
            )}
          </Group>
          <Entrance s={s} home />
        </div>
        <aside>
          <Group title="À votre rythme">
            <div className="invites">
              {recall && (
                <Row
                  id="now"
                  icon="cards"
                  desc={
                    made
                      ? "Exercice d’application"
                      : "Distinctions revues avec un indice"
                  }
                  run={s.start}
                >
                  Réviser maintenant
                </Row>
              )}
              <Row
                id="date"
                icon="cal"
                desc={
                  made ? "Cours et supports" : "Mardi 15 déc. · 18 h, Paris"
                }
                run={prepare}
              >
                Préparer la séance
              </Row>
            </div>
          </Group>
        </aside>
      </div>
    </>
  );
}
export function Session({ study: s }: { study: Study }) {
  const { data: c, nav: n } = s,
    l = c.lesson,
    v = l.version;
  const open = (kind: Kind, part = 2) => n.go({ sf: 5, kind, part });
  return (
    <>
      <Back run={n.back} />
      <div className="opening">
        <div>
          <div className="cap">
            Séance {String(s.book.number).padStart(2, "0")} · {s.book.date}
          </div>
          <h1>{l.title}</h1>
          <Button id="module" run={() => n.go({ sf: 3, module: l.id.module })}>
            {c.modules.find((m) => m.id === l.id.module)?.title}{" "}
            <Icon name="next" />
          </Button>
        </div>
        <Cover num={0} />
      </div>
      {s.model.offline && s.book.items.length > 0 ? (
        <Group title="Sur cet appareil">
          <Meta>
            Seuls les éléments préparés sont accessibles. Les autres supports
            restent indisponibles ici.
          </Meta>
          {s.book.items.map((r) => (
            <Row
              key={r.kind + r.part}
              id={"local-" + r.kind + r.part}
              icon="book"
              desc={names[r.kind] + " · Partie " + r.part + " · v" + r.revision}
              run={() => {
                const k = r.kind;
                if (k === "recall") return s.start();
                if (k === "image") return n.go({ sf: 7 });
                if (k === "original") return n.go({ sf: 6, part: r.part });
                if (k === "term") return n.go({ sf: 8 });
                open(k, r.part);
              }}
            >
              {r.title}
            </Row>
          ))}
        </Group>
      ) : !canOpen(c, "course", 2) ? (
        <Notice title="Publication suspendue" cls="deferred">
          Le contexte indispensable manque. L’original est conservé. Aucun
          dérivé disponible.
        </Notice>
      ) : (
        <div className="pair">
          <div>
            <Group title="Supports">
              {c.partial ? (
                <>
                  <Row
                    id="read"
                    icon="book"
                    desc={"Partie 2 sur 3 · v" + v + " · Lire la distinction"}
                    run={() => open("course")}
                  >
                    Texte structuré · Extrait
                  </Row>
                  <Notice cls="deferred" title="Deux parties différées">
                    1 · Relecture en cours. 3 · Attribution ambiguë.
                  </Notice>
                  <Button
                    id="scope"
                    icon="list"
                    run={() =>
                      s.show(
                        "Portée de l’extrait",
                        <Meta>
                          La distinction est autonome. Seule la partie 2 est
                          lisible. Les autres parties sont exclues des supports
                          et des activités.
                        </Meta>,
                      )
                    }
                  >
                    Détail de publication
                  </Button>
                </>
              ) : (
                <Row
                  id="start"
                  icon="book"
                  desc={"Cours intégral · v" + v}
                  run={() => open("course", 1)}
                >
                  Texte structuré
                </Row>
              )}
              {canOpen(c, "summary", 2) && (
                <Row
                  id="summary"
                  icon="page"
                  desc={"Les idées essentielles · v" + s.book.revisions.summary}
                  run={() => open("summary")}
                >
                  Synthèse
                </Row>
              )}
              {canOpen(c, "sheet", 2) && (
                <Row
                  id="sheet"
                  icon="cards"
                  desc={
                    "Définitions et distinctions · v" + s.book.revisions.sheet
                  }
                  run={() => open("sheet")}
                >
                  Fiche de révision
                </Row>
              )}
              <Row
                id="graph"
                icon="tree"
                desc={
                  get(s.book, "image")
                    ? "Trois notions reliées"
                    : "Indisponible"
                }
                run={() => s.nav.go({ sf: 7, book: bookId(s.book) })}
              >
                Schéma
              </Row>
              <Row
                id="source"
                desc="Transcription et historique"
                icon="time"
                run={() =>
                  s.show(
                    "Provenance",
                    <>
                      <Meta>
                        {label(c)} · Original{" "}
                        {String(s.book.number).padStart(2, "0")} v
                        {l.id.revision} · Texte structuré à partir du cours
                        fictif.
                      </Meta>
                      <Meta>Aucune référence externe vérifiée.</Meta>
                      <Button
                        id="history"
                        icon="time"
                        run={() => {
                          s.close();
                          n.go({ sf: 6 });
                        }}
                      >
                        Consulter l’original et les versions
                      </Button>
                    </>,
                    "M19",
                  )
                }
              >
                Original et versions
              </Row>
            </Group>
          </div>
          <aside>
            <Group title="Étudier">
              <Row
                id="resume"
                icon="tag"
                desc={"Partie 2 · v" + v}
                run={() => open("course")}
              >
                Reprendre la lecture
              </Row>
              {canOpen(c, "recall", 2) && (
                <Row
                  id="review"
                  icon="cards"
                  run={s.start}
                  desc="Rappel libre · sans note automatique"
                >
                  Réviser
                </Row>
              )}
              <Meta>Guidage indisponible.</Meta>
              <Button
                id="copies"
                run={() => n.go({ sf: 22, module: l.id.module })}
                icon="down"
              >
                Copies locales
              </Button>
            </Group>
          </aside>
        </div>
      )}
    </>
  );
}
