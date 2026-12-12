import { createRoot } from "react-dom/client";
import { App } from "./App";
import { scenarios, localAdapter, type Scenario } from "./fixtures";
import type { Page } from "./navigation";
import "./atlas/roles.css";
import "./atlas/foundation.css";
import "./local.css";
const option = new URLSearchParams(location.search).get("case") ?? "normal";
const scenario = Object.hasOwn(scenarios, option)
  ? (option as Scenario)
  : "normal";
const entry: Page | undefined =
  scenario === "old"
    ? { sf: 5, part: 2, kind: "course" }
    : scenario === "partial" || scenario === "suspended"
      ? { sf: 4 }
      : undefined;
const chooser = (
  <section className="choices" aria-label="Jeu fictif">
    <h2>Données fictives</h2>
    <p className="meta">
      Changer de situation réinitialise la session locale. Aucune donnée privée.
    </p>
    {Object.entries(scenarios).map(([id, title]) => (
      <a
        href={"?case=" + id}
        aria-current={scenario === id ? "page" : undefined}
        key={id}
      >
        {title}
      </a>
    ))}
  </section>
);
createRoot(document.getElementById("app")!).render(
  <App
    key={scenario}
    options={chooser}
    port={localAdapter(scenario)}
    entry={entry}
    long={scenario === "long"}
  />,
);
