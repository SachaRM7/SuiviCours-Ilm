import { Diagram } from "./Directory";
import { operational } from "./operations";
import { scenario } from "./store";
import { requireDelivery, qualify } from "./permission";
import { geometry, parts } from "./learning";
import { useState } from "react";
import landscape from "./atlas/paysage-2.svg?url";
import { Back, Button, Group, Meta, Notice } from "./ui";
import {
  bookId,
  byAnchor,
  get,
  names,
  ref,
  type Entry,
  type Mark,
} from "./corpus";
import {
  cache,
  current,
  disk,
  draftKey,
  keepBoth,
  load,
  pin,
  queue,
  setMode,
  sync,
} from "./store";
import type { Study } from "./study";
const caption = {
  favorite: "Favori",
  knowledge: "Connaissance",
  highlight: "Surlignage",
  note: "Annotation",
  flag: "À revoir",
  attempt: "Tentative",
  practice: "Étude",
};
function source(s: Study, id: string) {
  const hit = byAnchor(s.model.data, id);
  if (!hit) return;
  const { e, r } = hit;
  const book = bookId(e),
    part = r.part;
  if (r.kind === "term") s.nav.go({ sf: 8, book, part });
  else if (r.kind === "course" || r.kind === "summary" || r.kind === "sheet")
    s.nav.go({ sf: 5, kind: r.kind, part, book });
}
function Card({ s, item }: { s: Study; item: Entry }) {
  const { value: v } = item,
    hit = byAnchor(s.model.data, v.anchor);
  if (!hit) return null;
  return (
    <section className="leaf">
      <div className="cap">
        {caption[v.kind]} · {names[hit.r.kind]} v{hit.r.revision}
      </div>
      <blockquote dir="auto">{v.quote}</blockquote>
      {v.text && (
        <p className="remark" dir="auto">
          {v.text}
        </p>
      )}
      <Meta>
        {hit.e.title} · Partie {hit.r.part} · Cours v{hit.e.version}
      </Meta>
      <div className="actions">
        <Button
          id={"open-" + item.id}
          icon="book"
          run={() => source(s, v.anchor)}
        >
          Origine
        </Button>
        {["knowledge", "note"].includes(v.kind) && (
          <Button
            id={"edit-" + item.id}
            icon="pen"
            run={() =>
              s.nav.go({
                sf: v.kind === "note" ? 14 : 13,
                book: bookId(hit.e),
                anchor: v.anchor,
                quote: v.quote,
                mark: item.id,
              })
            }
          >
            Modifier
          </Button>
        )}
        <Button
          id={"remove-" + item.id}
          run={() =>
            s.show(
              "Retirer du carnet",
              <>
                <Meta>L’original et les autres éléments sont conservés.</Meta>
                <Button
                  id="remove"
                  run={() => {
                    if (s.put(v, item, true)) s.close();
                  }}
                >
                  Confirmer le retrait
                </Button>
              </>,
            )
          }
        >
          Retirer
        </Button>
      </div>
    </section>
  );
}
export function Personal({ s }: { s: Study }) {
  const fav = s.nav.page.sf === 12;
  const filter = (...k: Mark["kind"][]) =>
    s.entries.filter((e) => k.includes(e.value.kind));
  const items = filter(fav ? "favorite" : "knowledge");
  const notes = filter("note", "highlight", "flag");
  return (
    <>
      <div className="title">
        <div className="cap">Espace personnel</div>
        <h1>Carnet</h1>
      </div>
      <div className="switch">
        <Button id="knowledge" icon="note" run={() => s.nav.tab(11, true)}>
          Connaissances
        </Button>
        <Button
          id="favorites"
          icon="tag"
          run={() => {
            if (!fav) s.nav.go({ sf: 12 });
          }}
        >
          Favoris
        </Button>
      </div>
      {items.length ? (
        items.map((item) => <Card s={s} key={item.id} item={item} />)
      ) : fav ? (
        <Notice title="Aucun favori" icon="tag">
          Utilisez le signet du lecteur pour revenir à un passage.
        </Notice>
      ) : (
        <div className="feature illustrated">
          <img className="plate" alt="" src={landscape} />
          <div>
            <h2>Un recueil à composer</h2>
            <Meta>
              Gardez une notion ou un passage à votre rythme. Les supports de
              cours restent dans Cours.
            </Meta>
            <Button id="explore" icon="compass" run={() => s.nav.tab(10)}>
              Voir les notions
            </Button>
          </div>
        </div>
      )}
      {!fav && (
        <Group title="Annotations">
          {notes.length ? (
            notes.map((item) => <Card s={s} key={item.id} item={item} />)
          ) : (
            <Meta>Vos notes et surlignages apparaîtront ici.</Meta>
          )}
        </Group>
      )}
      <div className="actions">
        <Button id="create" icon="pen" run={() => s.nav.go({ sf: 9 })}>
          Choisir un passage
        </Button>
        <Button id="export-book" icon="down" run={() => s.nav.go({ sf: 25 })}>
          Exporter
        </Button>
      </div>
    </>
  );
}
export function Editor({ s }: { s: Study }) {
  const p = s.nav.page,
    anchor = p.anchor!,
    hit = byAnchor(s.model.data, anchor),
    quote = p.quote ?? "";
  const k = p.sf === 13 ? "knowledge" : "note";
  const item = s.entries.find((x) => x.id === p.mark);
  const id = hit
    ? draftKey(s.model.data, anchor) + "." + k + "." + (p.mark ?? quote)
    : "";
  const [text, set] = useState(
    () => localStorage.getItem(id) ?? item?.value.text ?? "",
  );
  const [err, error] = useState(false);
  if (!hit || !hit.r.body.some((b) => b.includes(quote)))
    return <Meta>Origine indisponible.</Meta>;
  function toggle(kind: "highlight" | "flag") {
    const prev = s.entries.find(
      (x) =>
        x.value.kind === kind &&
        x.value.anchor === anchor &&
        x.value.quote === quote,
    );
    return (
      <Button
        id={kind}
        icon={kind === "flag" ? "flag" : "pen"}
        run={() => s.put({ kind, anchor, quote, text: "" }, prev, !!prev)}
      >
        {prev
          ? "Retirer · " + caption[kind]
          : kind === "flag"
            ? "À revoir"
            : "Surligner"}
      </Button>
    );
  }
  return (
    <>
      <Back run={s.nav.back} />
      <div className="title">
        <div className="cap">
          {hit.e.title} · v{hit.r.revision} · Partie {hit.r.part}
        </div>
        <h1>{k === "knowledge" ? "Conserver une fiche" : "Note de lecture"}</h1>
      </div>
      <blockquote className="origin" dir="auto">
        {quote}
      </blockquote>
      <label>
        {k === "knowledge" ? "Remarque personnelle facultative" : "Ma note"}
        <textarea
          id="draft"
          dir="auto"
          maxLength={3000}
          value={text}
          onChange={(e) => {
            set(e.target.value);
            try {
              localStorage.setItem(id, e.target.value);
              error(false);
            } catch {
              error(true);
            }
          }}
        />
      </label>
      <Meta>
        {err
          ? "Échec du stockage du brouillon. Gardez cette fenêtre ouverte."
          : "Saisie personnelle · Brouillon sur cet appareil."}
      </Meta>
      {k === "knowledge" ? (
        <Notice icon="lens" title="Assistance K3 indisponible">
          Aucun envoi. Le passage peut être conservé tel quel.
        </Notice>
      ) : (
        <div className="actions">
          {toggle("highlight")}
          {toggle("flag")}
        </div>
      )}
      <Button
        id="save"
        cls="primary"
        run={() => {
          if (k === "note" && !text.trim())
            return s.message("Saisissez une note ou utilisez Surligner.");
          if (s.put({ kind: k, anchor, quote, text }, item)) {
            localStorage.removeItem(id);
            s.nav.back();
          }
        }}
      >
        {k === "knowledge" ? "Garder le passage" : "Enregistrer"}
      </Button>
    </>
  );
}
function reconnect(local: boolean) {
  setMode(!local);
  location.reload();
}
export function Downloads({ s }: { s: Study }) {
  const m = s.model,
    c = m.data,
    d = disk()!;
  const [manual, choose] = useState(d.pins);
  const [auto, allow] = useState(d.auto);
  const [note, status] = useState("");
  const [selected, select] = useState(s.nav.page.module ?? s.book.id.module);
  const saved = cache().data;
  const books = c.books.filter((e) => e.id.module === selected);
  function toggle(ids: string[]) {
    choose(
      manual.every((x) => !ids.includes(x)) ||
        ids.some((x) => !manual.includes(x))
        ? [...new Set([...manual, ...ids])]
        : manual.filter((x) => !ids.includes(x)),
    );
  }
  return (
    <>
      <Back run={s.nav.back} />
      <div className="title">
        <div className="cap">Sur cet appareil</div>
        <h1>Copies locales</h1>
      </div>
      <Notice
        title={m.offline ? "Hors connexion" : "Stockage local"}
        icon="down"
      >
        {saved.books.length
          ? saved.books.length +
            " " +
            (saved.books.length === 1 ? "version" : "versions") +
            " · " +
            saved.books.reduce((n, e) => n + e.items.length, 0) +
            " supports et dépendances."
          : "Aucune copie préparée."}{" "}
        Les écritures en attente restent séparées.
      </Notice>
      <div className="actions">
        <Button id="mode" run={() => reconnect(m.offline)}>
          {m.offline ? "Revenir en ligne" : "Étudier hors connexion"}
        </Button>
        <Button id="continuity" run={() => s.nav.go({ sf: 23 })}>
          Continuité
        </Button>
      </div>
      <label>
        Module
        <select
          id="module-select"
          value={selected}
          onChange={(e) => select(e.target.value)}
        >
          {c.modules.map((x) => (
            <option key={x.id} value={x.id}>
              {x.title}
            </option>
          ))}
        </select>
      </label>
      {!m.offline && (
        <>
          <label className="tick">
            <input
              id="auto"
              type="checkbox"
              checked={auto}
              onChange={() => allow(!auto)}
            />
            Préparer automatiquement le dernier rappel et ses dépendances
          </label>
          <Button
            id="whole"
            icon="stack"
            run={() =>
              toggle(
                books.flatMap((e) =>
                  e.items.map((x) => ref(e, x.kind, x.part)),
                ),
              )
            }
          >
            Sélectionner ou retirer le module
          </Button>
        </>
      )}
      {!books.length && <Meta>Aucune séance accessible.</Meta>}
      {books.map((e) => {
        const ids = e.items.map((x) => ref(e, x.kind, x.part));
        const count = ids.filter((id) => byAnchor(saved, id)).length;
        return (
          <details key={bookId(e)}>
            <summary>
              {e.title} · v{e.version}{" "}
              <small>
                {!count
                  ? "Non téléchargé"
                  : count === ids.length && !m.offline
                    ? "Disponible"
                    : "Copie locale · " + count + " éléments"}
              </small>
            </summary>
            {count > 0 && (
              <Button
                id={"open-" + e.id.course + "-" + e.version}
                icon="book"
                run={() => s.nav.go({ sf: 4, book: bookId(e) })}
              >
                Ouvrir la séance
              </Button>
            )}
            {!m.offline && (
              <Button
                id={"select-" + e.id.course + "-" + e.version}
                run={() => toggle(ids)}
              >
                Séance entière
              </Button>
            )}
            {e.items.map((r, i) => (
              <label className="tick" key={i}>
                <input
                  type="checkbox"
                  checked={manual.includes(ids[i])}
                  disabled={m.offline}
                  onChange={() => toggle([ids[i]])}
                />
                {e.id.professor === "T" && r.kind === "recall"
                  ? "Application"
                  : names[r.kind]}{" "}
                · partie {r.part} · v{r.revision}{" "}
                {byAnchor(saved, ids[i]) ? " · local" : ""}
              </label>
            ))}
          </details>
        );
      })}
      {!m.offline && (
        <Button
          id="pin"
          cls="primary"
          run={() => {
            try {
              pin(m, manual, auto);
              status("Sélection enregistrée · dépendances incluses");
              s.refresh();
            } catch {
              status(
                "Stockage indisponible. La copie précédente est conservée.",
              );
            }
          }}
        >
          Appliquer la sélection
        </Button>
      )}
      <p role="status">{note}</p>
    </>
  );
}
export function Continuity({ s }: { s: Study }) {
  const m = s.model,
    batch = queue(m.data);
  const [busy, wait] = useState(false),
    [note, set] = useState("");
  async function run(type: string) {
    if (busy) return;
    wait(true);
    set("");
    try {
      const next =
        type === "sync"
          ? await sync(m)
          : await load(
              type === "unit" ? "withdraw" : type,
              type === "unit"
                ? ref(geometry(m.data)!, "original", 1)
                : type === "withdraw"
                  ? ref(s.book, "term")
                  : null,
            );
      s.refresh(next);
      set("Accusés reçus · vérifiez les opérations restantes.");
    } catch {
      set("Confirmation impossible. Les écritures restent sur l’appareil.");
    } finally {
      wait(false);
    }
  }
  return (
    <>
      <Back run={s.nav.back} />
      <div className="title">
        <div className="cap">Sur cet appareil</div>
        <h1>Continuité</h1>
      </div>
      <Notice title={m.offline ? "Copie locale" : "Autorité locale simulée"}>
        {batch.length === 0
          ? "File vide"
          : batch.length + " en attente sur cet appareil"}{" "}
        · {m.entries.filter((x) => !x.removed).length}{" "}
        {m.entries.filter((x) => !x.removed).length > 1
          ? "éléments confirmés"
          : "élément confirmé"}{" "}
        dans cette vue.
      </Notice>
      {batch.map((p, i) => (
        <section className="leaf" key={i}>
          <b>{p.a ? caption[p.a.value.kind] : "Écriture protégée"}</b>
          <Meta>
            {
              {
                held: "Origine ou droits modifiés · conservée sans transfert",
                pending: "En attente",
                refused: "Refusée · conservée",
                conflict: "Conflit · les deux versions sont conservées",
              }[p.status]
            }
          </Meta>
          {p.status === "conflict" && p.a && (
            <>
              <p>
                {p.a.value.kind === "practice"
                  ? "Tentative locale conservée, rattachement interrompu."
                  : p.a.value.text}
              </p>
              <Meta>
                Version confirmée ·{" "}
                {p.a.value.kind === "practice"
                  ? "conservée séparément"
                  : m.entries.find((x) => x.id === p.a!.id)?.value.text}
              </Meta>
              {!p.a.remove &&
                !["attempt", "practice"].includes(p.a.value.kind) && (
                  <Button
                    id={"both" + i}
                    run={() => {
                      keepBoth(m, p.a!);
                      s.refresh();
                    }}
                  >
                    Conserver aussi une copie
                  </Button>
                )}
            </>
          )}
        </section>
      ))}
      <div role="status">{busy ? "Rapprochement en cours…" : note}</div>
      <div className="actions">
        {!m.offline && (
          <Button id="confirm" cls="primary" run={() => void run("sync")}>
            Synchroniser localement
          </Button>
        )}
        <Button id="mode" run={() => reconnect(m.offline)}>
          {m.offline ? "Revenir en ligne" : "Étudier hors connexion"}
        </Button>
      </div>
      {!m.offline && !operational(scenario) && (
        <Group title="Recette des droits">
          <Meta>Ces actions ne concernent que ce scénario fictif.</Meta>
          <div className="lab-actions">
            {get(s.book, "term") && (
              <Button id="withdraw" run={() => void run("withdraw")}>
                Retirer le terme et ses dérivés
              </Button>
            )}
            {geometry(m.data) && get(geometry(m.data)!, "course", 1) && (
              <Button id="withdraw-unit" run={() => void run("unit")}>
                Retirer le rectangle et ses dérivés
              </Button>
            )}
            {Object.values(m.lab.items).some(
              (i) => i.family === "FE-02" && i.version === 1,
            ) && (
              <Button id="revise" run={() => void run("revise")}>
                Passer le vocabulaire en v2
              </Button>
            )}
            <Button id="revoke" run={() => void run("revoke")}>
              Révoquer l’accès
            </Button>
            <Button id="restore" run={() => void run("restore")}>
              Rétablir les droits fictifs
            </Button>
          </div>
        </Group>
      )}
    </>
  );
}
export function PrintView({ s }: { s: Study }) {
  const p = s.nav.page,
    data = s.model.data,
    personal = p.sf === 25;
  const [opts, set] = useState<string[]>([]),
    [target, choose] = useState("");
  const hit = p.anchor && byAnchor(data, p.anchor);
  const toggle = (id: string, label: string) => (
    <label className="tick">
      <input
        type="checkbox"
        id={id}
        checked={opts.includes(id)}
        onChange={() =>
          set(opts.includes(id) ? opts.filter((x) => x !== id) : [...opts, id])
        }
      />
      {label}
    </label>
  );
  const texts = hit
    ? hit.e.items.filter(
        (r) =>
          r.kind === hit.r.kind &&
          (opts.includes("complete") || r.part === hit.r.part),
      )
    : [];
  const anchors = new Set(
    hit ? texts.map((r) => ref(hit.e, r.kind, r.part)) : [],
  );
  const marks = s.entries.filter(
    (x) =>
      (personal
        ? x.value.kind === "knowledge" || opts.includes(x.value.kind)
        : anchors.has(x.value.anchor) && opts.includes(x.value.kind)) &&
      (!target || target === x.value.anchor),
  );
  return (
    <>
      <div className="no-print">
        <Back run={s.nav.back} />
        <h1>Exporter</h1>
        <Meta>
          PDF de consultation via l’impression du navigateur. Aucun partage ni
          sauvegarde de restauration.
        </Meta>
        {personal && (
          <>
            <label>
              Périmètre
              <select value={target} onChange={(e) => choose(e.target.value)}>
                <option value="">Carnet entier</option>
                {[
                  ...new Set(
                    s.entries
                      .filter(
                        (x) => !["practice", "attempt"].includes(x.value.kind),
                      )
                      .map((x) => x.value.anchor),
                  ),
                ].map((a) => {
                  const h = byAnchor(data, a)!;
                  return (
                    <option key={a} value={a}>
                      {h.e.title} · {h.r.title} v{h.r.revision}
                    </option>
                  );
                })}
              </select>
            </label>
            {toggle("favorite", "Inclure les favoris")}
          </>
        )}
        {hit &&
          ["original", "course"].includes(hit.r.kind) &&
          toggle("complete", "Toutes les parties disponibles de cette version")}
        {toggle("note", "Inclure les annotations")}
        {toggle("highlight", "Inclure les surlignages")}
        {hit || marks.length > 0 ? (
          <Button
            id="pdf"
            cls="primary"
            run={() => {
              const anchorsToCheck = [
                ...anchors,
                ...marks.map((m) => m.value.anchor),
              ];
              const units = Object.keys(parts).filter((k) =>
                anchorsToCheck.some((a) => {
                  const h = byAnchor(data, a);
                  return (
                    h &&
                    h.e.id.course === "atelier" &&
                    h.r.part === parts[k as keyof typeof parts]
                  );
                }),
              );
              void Promise.all([
                ...units.map((u) => qualify(s.model, "unit", u)),
                ...anchorsToCheck
                  .filter((a) => byAnchor(data, a)?.e.id.professor === "T")
                  .map((a) => requireDelivery(s.model, a)),
              ])
                .then(() => {
                  if (!current(data)) throw Error();
                  window.print();
                })
                .catch(() => s.message("Droits à vérifier"));
            }}
          >
            Imprimer ou enregistrer
          </Button>
        ) : (
          <Meta>Aucun élément à exporter.</Meta>
        )}
      </div>
      <article className="proof">
        <div className="cap">Ilm · Consultation · Données fictives</div>
        <h1>
          {personal
            ? "Mon carnet"
            : hit && (opts.includes("complete") ? hit.e.title : hit.r.title)}
        </h1>
        {hit &&
          texts.map((r) => (
            <section key={r.part}>
              {opts.includes("complete") && <h2>{r.title}</h2>}
              <Meta>
                {hit.e.title} · {names[r.kind]} v{r.revision} · Partie {r.part}{" "}
                sur {hit.e.count} · Source {hit.e.id.source} v
                {hit.e.id.revision}
              </Meta>
              {r.kind === "image" && <Diagram edition={hit.e} r={r} />}
              {r.body.map((b, i) => (
                <p key={i} dir="auto">
                  {b}
                </p>
              ))}
            </section>
          ))}
        {marks.map((x) => {
          const h = byAnchor(data, x.value.anchor)!;
          return (
            <section key={x.id}>
              <h2>{caption[x.value.kind]} · personnel</h2>
              <blockquote>{x.value.quote}</blockquote>
              <p dir="auto">{x.value.text}</p>
              <Meta>
                {h.e.title} · {names[h.r.kind]} v{h.r.revision} · partie{" "}
                {h.r.part}
              </Meta>
            </section>
          );
        })}
      </article>
    </>
  );
}
