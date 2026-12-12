import { useLayoutEffect, useRef, type ReactNode } from "react";
import glyphs from "./atlas/glyphs.json";
import { enter, type Move } from "./motion";
export type Glyph = keyof typeof glyphs;
export function Icon({ name }: { name: Glyph }) {
  return (
    <svg className="icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d={glyphs[name]} />
    </svg>
  );
}
const images = import.meta.glob<string>("./atlas/module-*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});
export function Cover({ num }: { num: number }) {
  return (
    <img
      className="print"
      src={images["./atlas/module-" + num + ".svg"]}
      alt=""
    />
  );
}
type Action = {
  id: string;
  icon?: Glyph;
  children: ReactNode;
  run: () => void;
  cls?: string;
  label?: string;
  retainSelection?: boolean;
};
export function Button({
  id,
  label,
  children,
  run,
  icon,
  cls = "link",
  retainSelection,
}: Action) {
  return (
    <button
      onMouseDown={retainSelection ? (e) => e.preventDefault() : undefined}
      id={id}
      aria-label={label}
      className={cls}
      onClick={run}
    >
      {icon && <Icon name={icon} />}
      {children}
      {cls === "primary" && <Icon name="arr" />}
    </button>
  );
}
export function Tool({
  id,
  label,
  icon,
  run,
}: {
  id: string;
  label: string;
  icon: Glyph;
  run: () => void;
}) {
  return (
    <button
      className="square"
      title={label}
      aria-label={label}
      id={id}
      onClick={run}
    >
      <Icon name={icon} />
    </button>
  );
}
export function Row({
  id,
  icon,
  children,
  desc,
  run,
  cover,
  cls = "",
}: Action & { desc?: ReactNode; cover?: number }) {
  return (
    <button id={id} className={"row " + cls} onClick={run}>
      {cover != null ? (
        <Cover num={cover} />
      ) : (
        icon && (
          <i>
            <Icon name={icon} />
          </i>
        )
      )}
      <span>
        <b>{children}</b>
        {desc && <small>{desc}</small>}
      </span>
      <Icon name="next" />
    </button>
  );
}
export function Group({
  title,
  children,
  extra,
}: {
  title: string;
  children: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <section>
      <div className="heading">
        <h2>{title}</h2>
        {extra}
      </div>
      {children}
    </section>
  );
}
export function Meta({ children }: { children: ReactNode }) {
  return <p className="meta">{children}</p>;
}
export function Arabic({ children }: { children: ReactNode }) {
  return (
    <bdi dir="rtl" lang="ar">
      {children}
    </bdi>
  );
}
export function Notice({
  title,
  children,
  icon = "time",
  cls = "call",
}: {
  title: string;
  children: ReactNode;
  icon?: Glyph;
  cls?: string;
  label?: string;
  retainSelection?: boolean;
}) {
  return (
    <div className={cls}>
      <Icon name={icon} />
      <div>
        <b>{title}</b>
        <Meta>{children}</Meta>
      </div>
    </div>
  );
}
export function Back({ run }: { run: () => void }) {
  return (
    <Button id="back" cls="back" icon="back" run={run}>
      Retour
    </Button>
  );
}
export function Dialog({
  title,
  children,
  close,
  move = "M05",
}: {
  title: string;
  children: ReactNode;
  close: () => void;
  move?: Move;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current!;
    d.showModal();
    enter(d, move);
    return () => d.close();
  }, [move]);
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={close}>
      <div className="heading">
        <h2 id="dialog-title">{title}</h2>
        <Tool id="dismiss" icon="close" label="Fermer" run={close} />
      </div>
      {children}
    </dialog>
  );
}
