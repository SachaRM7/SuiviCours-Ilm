import { useEffect, useState, type ReactNode } from "react";
import { canOpen, key, record, type Attempt } from "./domain";
import { asCatalog, bookId, get, ref } from "./corpus";
import { menu, useNavigation, type Page } from "./navigation";
import { Home, Library, ModuleView, Session } from "./Course";
import { Reader, Detail } from "./Reader";
import { Review } from "./Review";
import { Button, Dialog, Icon, Meta, Notice, Tool } from "./ui";
import { Personal, Editor, Downloads, Continuity, PrintView } from "./Personal";
import { Directory, Versions, Graphic } from "./Directory";
import type { Study } from "./study";
import type { Move } from "./motion";
import type { Scenario } from "./scenarios";
import {
  current,
  enqueue,
  load,
  storageKey,
  visible,
  type Model,
  offline,
  setMode,
  queue,
} from "./store";
import { useControl } from "./useControl";
import { ControlRoom } from "./Control";
import { Published, Recent } from "./Published";
import { produced, diagram } from "./delivered";
import { operational } from "./operations";
import { scenario } from "./store";
import { Visual } from "./Visual";
import { Workshop, Entrance } from "./Workshop";
import { geometry } from "./learning";
import { legacy } from "./links";
const params = new URLSearchParams(location.search);
const link = params.get("legacy");
type Props = {
  scenario: Scenario;
  entry?: Page;
  long?: boolean;
  options: ReactNode;
};
export function App(props: Props) {
  const [model, set] = useState<Model>();
  const [error, fail] = useState(false),
    [round, retry] = useState(0);
  const [auth, login] = useState(!link || params.get("auth") !== "required");
  useEffect(() => {
    let live = true;
    if (auth && props.scenario !== "loading") {
      if (props.scenario === "error") fail(true);
      else
        load()
          .then((m) => {
            if (live) set(m);
          })
          .catch(() => {
            if (live) fail(true);
          });
    }
    return () => {
      live = false;
    };
  }, [props.scenario, round, auth]);
  useEffect(() => {
    if (!model) return;
    const reset = () => location.reload();
    function watch(e: StorageEvent) {
      if (e.key?.endsWith(".offline") || !current(model!.data)) reset();
    }
    addEventListener("storage", watch);
    addEventListener("offline", reset);
    const timer = setTimeout(
      reset,
      Math.max(1, model.data.expires - Date.now()),
    );
    return () => {
      clearTimeout(timer);
      removeEventListener("storage", watch);
      removeEventListener("offline", reset);
    };
  }, [model]);
  const denied = model?.revoked;
  const empty = model && !model.data.books.length;
  const resolved =
    model && link ? legacy(link, model.data, model.data.account) : null;
  const invalid = resolved && "error" in resolved ? resolved.error : "";
  if (model && !empty && !denied && !invalid)
    return (
      <Workspace
        {...props}
        entry={
          resolved && "page" in resolved
            ? resolved.page
            : props.scenario === "old" &&
                model.data.books.some((e) => e.number === 4 && e.version === 1)
              ? {
                  ...props.entry!,
                  book: bookId(
                    model.data.books.find(
                      (e) => e.number === 4 && e.version === 1,
                    )!,
                  ),
                }
              : props.entry
        }
        model={model}
        key={model.data.account + model.data.epoch}
        update={set}
      />
    );
  const again = () => {
    fail(false);
    retry(round + 1);
  };
  return (
    <main className="sf1">
      <div className="blank">
        <div className="cap">Ilm · Données fictives</div>
        <div role={error || denied ? "alert" : "status"}>
          <h1>
            {!auth
              ? "Connexion simulée"
              : denied
                ? "Accès refusé"
                : invalid
                  ? "Lien indisponible"
                  : error
                    ? "Lecture interrompue"
                    : empty
                      ? "Votre espace d’étude"
                      : "Ouverture de votre espace"}
          </h1>
          <Meta>
            {!auth
              ? "Reprendre le lien avec le compte fictif de ce navigateur."
              : denied
                ? "Accès retiré. Les écritures en attente restent isolées."
                : invalid ||
                  (error
                    ? "Accès ou copie indisponible. Aucune modification envoyée."
                    : empty
                      ? offline()
                        ? "Aucun support préparé sur cet appareil."
                        : "Aucun module disponible dans cette bibliothèque."
                      : "En attente de la bibliothèque locale.")}
          </Meta>
        </div>
        {!auth && (
          <Button id="login" cls="primary" run={() => login(true)}>
            Continuer
          </Button>
        )}
        {error && (
          <Button id="retry" run={again}>
            Réessayer
          </Button>
        )}
        {offline() && (
          <Button
            id="online"
            run={() => {
              setMode(false);
              location.reload();
            }}
          >
            Revenir en ligne
          </Button>
        )}
        {denied && props.scenario !== "denied" && !offline() && (
          <Button
            id="restore"
            run={() =>
              void load("restore")
                .then(set)
                .catch(() => fail(true))
            }
          >
            Rétablir les droits fictifs
          </Button>
        )}
        {props.options}
      </div>
    </main>
  );
}
function Workspace({
  entry,
  long,
  options,
  model,
  update,
}: Props & { model: Model; update: (m: Model) => void }) {
  const control = useControl(model, update);
  const catalog = model.data,
    store = storageKey(catalog) + "." + catalog.epoch;
  const n = useNavigation(entry ?? { sf: 1 }, long, store + ".position");
  const { page, space } = n,
    sf = page.sf;
  const books = catalog.books;
  const wanted = sf === 1 ? n.reading?.book : page.book;
  const book = books.find((e) => bookId(e) === wanted) ?? books[0];
  const c = asCatalog(catalog, book);
  const [filters, setFilters] = useState(["", ""]);
  const [size, resize] = useState<number>();
  const [panel, setPanel] = useState<{
    title: string;
    body: ReactNode;
    move?: Move;
  }>();
  const [hints, remember] = useState<number[]>([]);
  const [status, message] = useState("");
  useEffect(() => {
    const t = setTimeout(() => message(""), 3600);
    return () => clearTimeout(t);
  }, [status]);
  const close = () => setPanel(undefined);
  const refresh = (m?: Model) => update(m ?? { ...model });
  const entries = visible(model);
  const history = entries
    .filter(
      (x) =>
        x.value.kind === "attempt" && x.value.anchor === ref(book, "recall"),
    )
    .map((x) => JSON.parse(x.value.text) as Attempt);
  const s: Study = {
    data: c,
    book,
    model,
    entries,
    nav: n,
    close,
    refresh,
    message,
    show: (title, body, move) => setPanel({ title, body, move }),
    unavailable: (title) =>
      setPanel({
        title,
        body: (
          <Meta>
            Cette fonction est indisponible dans la version locale. Aucune
            opération effectuée.
          </Meta>
        ),
      }),
    put(value, item, remove, id) {
      try {
        enqueue(model, value, item, remove, id);
        refresh();
        message("Enregistré sur cet appareil · En attente");
        return true;
      } catch {
        message("Échec local · Conservez votre saisie.");
        return false;
      }
    },
    edit(r, action, item) {
      const anchor = ref(book, r.kind, r.part);
      const selected = window.getSelection()?.toString().trim() ?? "";
      const quote =
        item?.value.quote ??
        (selected && r.body.some((t) => t.includes(selected))
          ? selected
          : r.body[0]);
      if (action === "favorite") {
        const prev = entries.find(
          (x) =>
            x.value.anchor === anchor &&
            x.value.kind === "favorite" &&
            x.value.quote === quote,
        );
        s.put({ kind: action, anchor, quote, text: "" }, prev, !!prev);
      } else
        n.go({
          sf: action === "note" ? 14 : 13,
          anchor,
          quote,
          mark: item?.id,
          book: bookId(book),
        });
    },
    start() {
      if (produced(book)) return n.go({ sf: 15, book: bookId(book) });
      if (n.pending) return n.tab(16);
      if (canOpen(c, "recall", 2))
        n.go({
          sf: 17,
          book: bookId(book),
          attempt: {
            id: crypto.getRandomValues(new Uint32Array(1))[0] + 1,
            identity: key(c.lesson.id),
            version: c.lesson.version,
            help: false,
          },
        });
    },
  };
  function rate(a: Attempt, result: NonNullable<Attempt["result"]>) {
    const updated = record(c, a, history, result);
    const r = get(book, "recall");
    if (updated === history || !r) return;
    if (
      s.put(
        {
          kind: "attempt",
          anchor: ref(book, "recall"),
          quote: r.body[0],
          text: JSON.stringify(updated.at(-1)),
        },
        undefined,
        false,
        "try-" + a.id,
      )
    )
      n.go({ sf: 19, attempt: a }, "M11");
  }
  const readers = { study: s, size, resize };
  const label = menu.find((x) => x[0] === space)![1];
  const [large, change] = useState(
    () => matchMedia("(min-width:1024px)").matches,
  );
  useEffect(() => {
    const q = matchMedia("(min-width:1024px)");
    const update = () => change(q.matches);
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  const context =
    large && sf === 8 && n.previous?.sf === 5 && n.previous.book === page.book
      ? n.previous
      : null;
  function screen() {
    if (page.book && page.book !== bookId(book))
      return (
        <Notice title="Version indisponible">
          Revenez aux cours pour choisir une version accessible.
        </Notice>
      );
    if (sf >= 26)
      return <ControlRoom s={s} control={control} key={page.shipment ?? sf} />;
    if (produced(book) && sf === 16 && !page.workshop) return null;
    if (produced(book) && page.book) {
      if ([4, 15, 17, 18, 19, 21].includes(sf))
        return <Published s={s} key={page.trial ?? sf} />;
      if (sf === 7 || page.figure === "produit") {
        const g = diagram(book, catalog);
        return g ? (
          <Visual s={s} spec={g} />
        ) : (
          <Meta>Schéma indisponible.</Meta>
        );
      }
    }
    if (page.figure) {
      const spec = model.lab.graphics.find((g) => g.id === page.figure);
      return spec ? (
        <Visual s={s} spec={spec} key={page.figure + sf} />
      ) : (
        <Meta>Schéma indisponible.</Meta>
      );
    }
    if (
      page.workshop ||
      page.exercise ||
      sf === 15 ||
      sf === 20 ||
      sf === 21 ||
      (sf === 4 && book.id.course === "atelier")
    )
      return (
        <Workshop
          key={sf + String(page.trial) + String(page.unit) + String(page.scope)}
          s={s}
        />
      );
    switch (sf) {
      case 1:
        return <Home study={s} />;
      case 2:
        return <Library study={s} filters={filters} setFilters={setFilters} />;
      case 3:
        return <ModuleView study={s} />;
      case 4:
        return <Session study={s} />;
      case 5:
        return <Reader {...readers} page={page} />;
      case 6:
        return <Versions s={s} />;
      case 7:
        return <Graphic s={s} />;
      case 8:
        return canOpen(c, "term", 2) ? (
          <Detail study={s} />
        ) : (
          <Meta>Terme indisponible.</Meta>
        );
      case 9:
      case 10:
        return <Directory s={s} key={sf} />;
      case 11:
      case 12:
        return <Personal s={s} />;
      case 13:
      case 14:
        return (
          <Editor s={s} key={String(page.anchor) + ":" + page.mark + sf} />
        );
      case 22:
        return <Downloads s={s} />;
      case 23:
        return <Continuity s={s} />;
      case 24:
      case 25:
        return <PrintView s={s} />;
      default:
        return (
          <Review
            study={s}
            history={history}
            rate={rate}
            hints={hints}
            remember={(id) => remember((prev) => [...prev, id])}
          />
        );
    }
  }
  function open(sf: 22 | 23) {
    close();
    n.go({ sf });
  }
  return (
    <>
      <header>
        <div className="top">
          <div className="identity">
            <button className="brand" id="brand" onClick={() => n.tab(1)}>
              <svg width="40" viewBox="0 0 48 48" aria-hidden="true"></svg>Ilm
            </button>
            <Button
              id="demo"
              cls="demo"
              run={() => s.show("Version locale", options)}
            >
              Démo
            </Button>
            {sf !== space && (
              <button
                className="entry"
                id="entry"
                aria-label={"Index · Entrée de " + label}
                onClick={() => n.tab(space, true)}
              >
                Index<span> · {label}</span>
              </button>
            )}
          </div>
          <nav aria-label="Espaces">
            {menu.map(([id, text, k]) => (
              <button
                key={id}
                id={"tab" + id}
                aria-current={space === id ? "page" : undefined}
                onClick={() => n.tab(id)}
              >
                <Icon name={k} />
                {text}
              </button>
            ))}
          </nav>
          <div>
            <Tool
              id="search"
              label="Recherche globale"
              icon="find"
              run={() => n.go({ sf: 9 })}
            />
            <Tool
              id="menu"
              label="Menu général"
              icon="menu"
              run={() =>
                s.show(
                  "Menu",
                  <>
                    {geometry(catalog) && (
                      <Button
                        id="open-workshop"
                        icon="tree"
                        run={() => {
                          close();
                          n.go({ sf: 4, book: bookId(geometry(catalog)!) });
                        }}
                      >
                        Atelier de géométrie
                      </Button>
                    )}
                    <Button id="downloads" icon="down" run={() => open(22)}>
                      Copies locales
                    </Button>
                    <Button id="sync" icon="time" run={() => open(23)}>
                      Continuité · {queue(catalog).length} en attente
                    </Button>
                    {operational(scenario) ? (
                      <Button
                        id="control"
                        run={() => {
                          close();
                          n.go({ sf: 28 });
                        }}
                      >
                        Centre de production
                      </Button>
                    ) : (
                      <Button
                        id="open-production"
                        run={() => {
                          location.search = "?case=production";
                        }}
                      >
                        Production simulée
                      </Button>
                    )}{" "}
                    {!operational(scenario) && (
                      <Notice title="Supervision indisponible">
                        Aucune connexion, importation ou production active. Les
                        cours et les révisions utilisent des données fictives.
                      </Notice>
                    )}
                    {options}
                  </>,
                )
              }
            />
          </div>
        </div>
      </header>
      <main
        onClickCapture={(e) => {
          if (e.target instanceof Element)
            e.target.closest("button")?.focus({ preventScroll: true });
        }}
        ref={n.main}
        tabIndex={-1}
        className={"sf" + sf + (context ? " split" : "")}
      >
        {context && (
          <div inert>
            <Reader {...readers} page={context} passive />
          </div>
        )}
        <div key={sf + String(page.book)}>
          {model.offline && sf !== 22 && sf !== 23 && (
            <Button id="local-state" icon="down" run={() => open(23)}>
              Copie locale · Continuité
            </Button>
          )}
          {sf === 16 && !page.workshop && geometry(catalog) && (
            <Entrance s={s} />
          )}
          {sf === 16 && !page.workshop && <Recent s={s} />}
          {screen()}
          {sf === 1 && <Recent s={s} />}
        </div>
      </main>
      {status && (
        <div className="receipt" role="status">
          {status}
        </div>
      )}
      {panel && (
        <Dialog close={close} title={panel.title} move={panel.move}>
          {panel.body}
        </Dialog>
      )}
    </>
  );
}
