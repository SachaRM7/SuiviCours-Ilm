import { type ReactNode } from "react";
import { menu, type Space } from "./navigation";
import { Group, Row, Icon } from "./ui";
import { type Module } from "./domain";
export function Spaces({
  space,
  tab,
}: {
  space: Space;
  tab: (s: Space) => void;
}) {
  return (
    <nav aria-label="Espaces">
      {menu.map(([id, text, k]) => (
        <button
          key={id}
          id={"tab" + id}
          aria-current={space === id ? "page" : undefined}
          onClick={() => tab(id)}
        >
          <Icon name={k} />
          {text}
        </button>
      ))}
    </nav>
  );
}
export function ModuleList({
  matches,
  open,
}: {
  matches: Module[];
  open: (id: string) => void;
}) {
  return (
    <>
      {" "}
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
                  run={() => open(m.id)}
                >
                  {m.title}
                </Row>
              ))}
            </Group>
          )
        );
      })}
    </>
  );
}
export function Panorama({ children }: { children: ReactNode }) {
  return (
    <section className="hero">
      <div className="panorama" />
      <div className="heroText">{children}</div>
    </section>
  );
}
