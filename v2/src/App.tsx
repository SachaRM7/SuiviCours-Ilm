import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  canOpen,
  key,
  record,
  type Attempt,
  type Catalog,
  type StudyPort,
} from "./domain";
import { menu, useNavigation, type Page } from "./navigation";
import { Home, Library, ModuleView, Session } from "./Course";
import { Reader, Detail } from "./Reader";
import { Review } from "./Review";
import { Button, Dialog, Icon, Meta, Notice, Tool } from "./ui";
import type { Study } from "./study";
import type { Move } from "./motion";

type State =
  { status: "loading" | "error" } | { status: "ready"; data: Catalog };
type Props = {
  port: StudyPort;
  options: ReactNode;
  entry?: Page;
  long?: boolean;
};
export function App(props: Props) {
  const [state, set] = useState<State>({ status: "loading" });
  const [round, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    set({ status: "loading" });
    props.port
      .load(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) set({ status: "ready", data });
      })
      .catch(() => {
        if (!controller.signal.aborted) set({ status: "error" });
      });
    return () => controller.abort();
  }, [props.port, round]);
  if (
    state.status === "ready" &&
    state.data.canRead &&
    state.data.modules.length &&
    state.data.schema === props.port.contract
  )
    return (
      <Workspace
        c={state.data}
        entry={props.entry}
        options={props.options}
        long={props.long}
      />
    );
  const loading = state.status === "loading",
    fail = state.status === "error";
  const denied =
    state.status === "ready" &&
    (!state.data.canRead || state.data.schema !== props.port.contract);
  return (
    <main className="sf1">
      <div className="blank">
        <div className="cap">Ilm · Données fictives</div>
        <div role={fail || denied ? "alert" : "status"}>
          <h1>
            {loading
              ? "Ouverture de votre espace"
              : fail
                ? "Lecture interrompue"
                : denied
                  ? "Accès refusé"
                  : "Votre espace d’étude"}
          </h1>
          <Meta>
            {loading
              ? "En attente de la bibliothèque locale."
              : fail
                ? "Le chargement a échoué. Aucun contenu n’a été remplacé."
                : denied
                  ? "Les ressources ne sont pas accessibles avec ces droits."
                  : "Aucun module disponible dans cette bibliothèque."}
          </Meta>
        </div>
        {fail && (
          <Button id="retry" icon="time" run={() => retry(round + 1)}>
            Réessayer
          </Button>
        )}
        {props.options}
      </div>
    </main>
  );
}

function Workspace({
  c,
  entry,
  options,
  long,
}: {
  c: Catalog;
  entry?: Page;
  long?: boolean;
  options: ReactNode;
}) {
  const n = useNavigation(entry ?? { sf: 1 }, long);
  const { page, space } = n,
    sf = page.sf;
  const [filters, setFilters] = useState(["", ""]);
  const [size, resize] = useState<number>();
  const [panel, setPanel] = useState<{
    title: string;
    body: ReactNode;
    move?: Move;
  }>();
  const [history, save] = useState<Attempt[]>([]);
  const [hints, remember] = useState<number[]>([]);
  const next = useRef(0);
  const close = () => setPanel(undefined);
  const s: Study = {
    data: c,
    nav: n,
    show: (title, body, move) => setPanel({ title, body, move }),
    close,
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
    start: () => {
      if (n.pending) return n.tab(16);
      if (canOpen(c, "recall", 2))
        n.go({
          sf: 17,
          attempt: {
            id: ++next.current,
            identity: key(c.lesson.id),
            version: c.lesson.version,
            help: false,
          },
        });
    },
  };
  function rate(a: Attempt, result: NonNullable<Attempt["result"]>) {
    const updated = record(c, a, history, result);
    if (updated === history) return;
    save(updated);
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
  const context = large && sf === 8 && n.previous?.sf === 5 ? n.previous : null;
  function screen() {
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
      case 8:
        return canOpen(c, "term", 2) ? (
          <Detail study={s} />
        ) : (
          <Meta>Terme indisponible.</Meta>
        );
      case 11:
      case 10:
        return (
          <>
            <div className="title">
              <div className="cap">Version locale</div>
              <h1>{label}</h1>
            </div>
            <Notice
              title="Fonction indisponible"
              icon={sf === 11 ? "note" : "lang"}
            >
              {sf === 11
                ? "Aucun ajout automatique au carnet. La gestion des fiches, favoris et annotations n’est pas encore intégrée."
                : "Le lexique global n’est pas encore intégré. Les termes disponibles restent consultables depuis leur passage."}
            </Notice>
            <Button id="courses" run={() => n.tab(2)} icon="book">
              Retour aux cours
            </Button>
          </>
        );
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
              run={() => s.unavailable("Recherche globale")}
            />
            <Tool
              id="menu"
              label="Menu général"
              icon="menu"
              run={() =>
                s.show(
                  "Menu",
                  <>
                    <Notice title="Supervision indisponible">
                      Aucune connexion, importation ou production active. Les
                      cours et les révisions utilisent des données fictives.
                    </Notice>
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
        <div>{screen()}</div>
      </main>
      {panel && (
        <Dialog close={close} title={panel.title} move={panel.move}>
          {panel.body}
        </Dialog>
      )}
    </>
  );
}
