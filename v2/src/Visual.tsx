import { useEffect, useRef, useState } from "react";
import { compose } from "../lab/compose.js";
import type { Study } from "./study";
import { ref as reference } from "./corpus";
import { requireDelivery, qualify } from "./permission";
import { Arabic, Back, Button, Meta, Notice, Row, Group } from "./ui";
import { bookId } from "./corpus";
import { geometry, type Graphic } from "./learning";
const forms: Record<string, string> = {
  carte: "Carte des notions",
  diagramme: "Méthode de calcul",
  chronologie: "Déroulé du cours",
  tableau: "Tableau bilingue",
  relation: "Relation",
};
export function Figures({ s }: { s: Study }) {
  return (
    <Group title="Supports graphiques">
      {s.model.lab.graphics.map((g) => (
        <Row
          key={g.id}
          id={"visual-" + g.id}
          icon="tree"
          desc={forms[g.kind] + " · v" + g.version}
          run={() =>
            s.nav.go({
              sf: 7,
              figure: g.id,
              book: bookId(geometry(s.model.data)!),
            })
          }
        >
          {g.title}
        </Row>
      ))}
    </Group>
  );
}
function Alternative({ spec }: { spec: Graphic }) {
  return (
    <ol className="steps visual-text">
      {spec.rows.map((r, i) => (
        <li key={i}>
          {r.from > 0 && (
            <div className="cap">
              {r.from} → {i + 1} · {r.link}
            </div>
          )}
          <p>{r.fr}</p>
          <Arabic>{r.ar}</Arabic>
        </li>
      ))}
    </ol>
  );
}
export function Visual({ s, spec }: { s: Study; spec: Graphic }) {
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, set] = useState(1),
    [text, toggle] = useState(false),
    [status, signal] = useState(""),
    [height, measure] = useState(0);
  const made = spec.id === "produit";
  const m = s.model,
    print = s.nav.page.sf === 24;
  const refresh = () =>
    made
      ? requireDelivery(m, reference(s.book, "image"))
      : qualify(m, "graphic", spec.id);
  useEffect(() => {
    let generation = 0;
    const box = ref.current!;
    async function draw() {
      const ticket = ++generation;
      signal("");
      box.replaceChildren();
      const stage = document.createElement("div");
      stage.style.cssText =
        "position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none";
      let checked = false;
      try {
        await (made
          ? requireDelivery(m, reference(s.book, "image"))
          : qualify(m, "graphic", spec.id));
        if (generation !== ticket) return;
        checked = true;
        let fallback = false;
        try {
          await Promise.all(
            ["dm-sans", "noto-naskh-arabic", "source-serif-4"].map(
              async (f) => {
                if (!(await document.fonts.load("20px " + f)).length)
                  fallback = true;
              },
            ),
          );
        } catch {
          fallback = true;
        }
        if (generation !== ticket) return;
        const width = print
          ? 664
          : Math.max(
              320,
              Math.min(1200, Math.floor(box.getBoundingClientRect().width)),
            );
        document.body.append(stage);
        const { svg } = compose(stage, {
          spec,
          width,
          scale: print ? 1 : zoom,
          fallback,
        });
        checked = false;
        await (made
          ? requireDelivery(m, reference(s.book, "image"))
          : qualify(m, "graphic", spec.id));
        if (generation !== ticket) return;
        svg.setAttribute("data-scale", String(print ? 1 : zoom));
        box.replaceChildren(svg);
        measure(Number(svg.getAttribute("height")));
        signal(fallback ? "fallback" : "ready");
      } catch {
        if (generation === ticket) signal(checked ? "large" : "denied");
      } finally {
        stage.remove();
      }
    }

    // Only recompose on changes of width, not on the SVG's own height.
    let width = -1,
      frame = 0;
    const resize = new ResizeObserver(([e]) => {
      if (width !== e.contentRect.width) {
        width = e.contentRect.width;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => void draw());
      }
    });
    resize.observe(box);
    return () => {
      generation++;
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [spec, m, print, zoom, made, s.book]);
  const allowed = ["ready", "fallback", "large"].includes(status);
  const alt = text || status === "large";
  return (
    <>
      <div className="no-print">
        <Back run={s.nav.back} />
      </div>
      {status === "denied" ? (
        <Notice title="Support indisponible">
          Vérifiez les droits puis rouvrez le cours.
        </Notice>
      ) : (
        <>
          <div className="title">
            <div className="cap">
              Géométrie · Cours v{s.book.version} · Schéma v{spec.version}
            </div>
            <h1>{alt ? spec.title : forms[spec.kind]}</h1>
            <Meta>
              Support dérivé · Arabe reformulé en laboratoire. Professeur
              fictif, référence non précisée.
            </Meta>
          </div>
          {!print && (
            <div className="lens no-print">
              {[1, 1.5, 2].map((z) => (
                <button
                  key={z}
                  id={"zoom" + z * 100}
                  aria-pressed={z === zoom && !alt}
                  className="link"
                  onClick={() => {
                    toggle(false);
                    set(z);
                  }}
                >
                  {z * 100} %
                </button>
              ))}
              <Button id="alternative" run={() => toggle(!text)}>
                {alt ? "Schéma" : "Texte"}
              </Button>
            </div>
          )}
          {status === "fallback" && <Meta>Police de remplacement active.</Meta>}
          {status === "large" && (
            <Meta>
              Format trop étroit pour le schéma. Lecture textuelle complète.
            </Meta>
          )}
          {allowed && !alt && !print && height > innerHeight && (
            <div className="waypoints no-print" aria-label="Aller à une étape">
              {spec.rows.map((r, i) => (
                <Button
                  label={"Étape " + (i + 1) + " · " + (r.link || "Départ")}
                  id={"way" + i}
                  key={i}
                  run={() => {
                    const dot = ref.current?.querySelectorAll("circle")[i];
                    if (dot)
                      window.scrollBy({
                        top: dot.getBoundingClientRect().top - 100,
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      });
                  }}
                >
                  {i === 0 ? "Départ" : "Étape " + (i + 1)}
                </Button>
              ))}
            </div>
          )}
          <div
            className={"drawing" + (alt ? " masked" : "")}
            aria-hidden={alt}
            ref={ref}
          />
          {!allowed && <Meta>Vérification du support…</Meta>}
          {allowed && (
            <>
              {(alt || print) && <Alternative spec={spec} />}
              <Meta>
                {made
                  ? "Source fictive " +
                    s.book.id.source +
                    " r" +
                    s.book.id.revision +
                    " · area et word v1"
                  : "Source fictive r1 · Rectangle v1 · Glossaire atelier-ar v1"}
              </Meta>
              <div className="actions no-print">
                {print ? (
                  <Button
                    id="pdf"
                    cls="primary"
                    run={() =>
                      void refresh()
                        .then(() => window.print())
                        .catch(() => signal("denied"))
                    }
                  >
                    Imprimer ou enregistrer
                  </Button>
                ) : (
                  <>
                    <Button
                      id="visual-origin"
                      icon="book"
                      run={() =>
                        s.nav.go({
                          sf: 5,
                          book: bookId(s.book),
                          part: made ? 2 : 1,
                          kind: "course",
                        })
                      }
                    >
                      Passage d’origine
                    </Button>
                    <Button
                      id="visual-practice"
                      cls="primary"
                      run={() =>
                        made
                          ? s.nav.go({ sf: 15, book: bookId(s.book) })
                          : s.nav.go({ sf: 15, unit: "aire" })
                      }
                    >
                      Étudier le calcul
                    </Button>
                    <Button
                      id="visual-export"
                      icon="down"
                      run={() =>
                        s.nav.go({
                          sf: 24,
                          book: bookId(s.book),
                          figure: spec.id,
                        })
                      }
                    >
                      Exporter avec le texte
                    </Button>
                  </>
                )}
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}
