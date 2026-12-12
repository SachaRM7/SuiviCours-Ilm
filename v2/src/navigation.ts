import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { enter, type Move } from "./motion";
import type { Attempt } from "./domain";
export const menu = [
  [2, "Cours", "book"],
  [16, "Révisions", "cards"],
  [1, "Accueil", "home"],
  [11, "Carnet", "note"],
  [10, "Vocabulaire", "lang"],
] as const;
export type Space = (typeof menu)[number][0];
export type Kind = "course" | "summary" | "sheet";
export type Page = {
  sf:
    | Space
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 12
    | 13
    | 14
    | 15
    | 20
    | 21
    | 17
    | 18
    | 19
    | 22
    | 23
    | 24
    | 25
    | 26
    | 27
    | 28
    | 29;
  book?: string;
  shipment?: string;
  figure?: string;
  unit?: import("./learning").Unit;
  exercise?: string;
  trial?: string;
  lane?: import("./learning").Lane;
  workshop?: boolean;
  rayon?: string;
  q?: string;
  scope?: string;
  anchor?: string;
  area?: Space;
  mark?: string;
  quote?: string;
  part?: number;
  kind?: Kind;
  module?: string;
  attempt?: Attempt;
  y?: number;
  focus?: string;
};
type Stack = Page[];
type Trail = {
  space: Space;
  stack: Stack;
  tabs: Partial<Record<Space, Stack>>;
};
export function useNavigation(
  initial: Page,
  long = false,
  resumeKey: string | null = "",
) {
  const [trail, setTrail] = useState<Trail>({
    space: menu.find((x) => x[0] === initial.sf)?.[0] ?? 2,
    stack: [initial],
    tabs: {},
  });
  const { space, stack, tabs } = trail;
  const page = stack.at(-1)!;
  const saved = useRef(new Map<string, Trail>());
  const position = useRef("");
  const reading = useRef<Page | undefined>(
    long
      ? { sf: 5, kind: "course", part: 3 }
      : resumeKey === null
        ? undefined
        : (JSON.parse(localStorage.getItem(resumeKey) ?? "null") ?? undefined),
  );
  const move = useRef<Move | null>(null);
  const prev = useRef(space);
  const main = useRef<HTMLElement>(null);
  const fields = useRef(new WeakMap<Page, { q: string; scope: string }>());
  function query(q: string, scope: string) {
    fields.current.set(page, { q, scope });
  }
  function snapshot() {
    const active = document.activeElement;
    const focus =
      active instanceof HTMLElement && active.closest("main")
        ? active.id
        : undefined;
    const here = {
      ...page,
      ...fields.current.get(page),
      y: scrollY,
      focus: focus || page.focus,
    };
    if (resumeKey !== null && page.sf === 5 && space === 2) {
      reading.current = here;
      try {
        localStorage.setItem(resumeKey, JSON.stringify(here));
      } catch {
        /* local writes have separate receipts */
      }
    }
    return { ...trail, stack: [...stack.slice(0, -1), here] };
  }
  function commit(current: Trail, next: Trail, m: Move) {
    saved.current.set(position.current, current);
    position.current = crypto.randomUUID();
    history.pushState(position.current, "");
    move.current = m;
    setTrail(next);
  }
  function go(to: Page, m: Move = "M09") {
    const cur = snapshot();
    if (
      [4, 5, 6, 7, 8, 13, 14, 15, 17, 18, 19, 20, 21, 24].includes(to.sf) &&
      !to.book
    )
      to = { ...to, book: page.book };
    if (to.sf === 17 && !to.exercise && space !== 16) {
      const nextTabs = { ...tabs, [space]: cur.stack };
      delete nextTabs[16];
      commit(cur, { space: 16, stack: [{ sf: 16 }, to], tabs: nextTabs }, m);
      return;
    }
    const dest =
      page.sf === 1 ? ([16, 20, 21].includes(to.sf) ? 16 : 2) : space;
    commit(
      cur,
      { ...cur, space: to.area ?? dest, stack: [...cur.stack, to] },
      m,
    );
  }
  function tab(n: Space, root = false) {
    if (!root && space === n && n !== 1) return;
    const cur = snapshot();
    const nextTabs = { ...tabs, [space]: cur.stack };
    const nextStack = (!root && n !== 1 && tabs[n]) || [{ sf: n }];
    delete nextTabs[n];
    commit(cur, { space: n, stack: nextStack, tabs: nextTabs }, "M01");
  }
  function back() {
    if (stack.length < 2) {
      tab(space === page.sf ? 1 : space, true);
      return;
    }
    const cur = snapshot();
    const next = stack.slice(0, -1);
    commit(
      cur,
      { ...cur, stack: next, space: next.at(-1)?.sf === 1 ? 1 : space },
      "M03",
    );
  }
  useLayoutEffect(() => {
    position.current = crypto.randomUUID();
    history.replaceState(position.current, "");
    history.scrollRestoration = "manual";
  }, []);
  useEffect(() => {
    function pop(e: PopStateEvent) {
      const dest = saved.current.get(e.state);
      if (!dest) return;
      document
        .querySelector("dialog[open]")
        ?.dispatchEvent(new Event("cancel"));
      saved.current.set(position.current, snapshot());
      position.current = e.state;
      move.current = "M03";
      setTrail(dest);
    }
    function escape(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        !document.querySelector("dialog[open]") &&
        page.sf !== 1
      )
        back();
    }
    addEventListener("pagehide", snapshot);
    addEventListener("popstate", pop);
    addEventListener("keydown", escape);
    return () => {
      removeEventListener("pagehide", snapshot);
      removeEventListener("popstate", pop);
      removeEventListener("keydown", escape);
    };
  });
  useLayoutEffect(() => {
    const root = main.current;
    if (!root) return;
    const target = page.focus && document.getElementById(page.focus);
    (target || root).focus({ preventScroll: true });
    scrollTo(0, page.y ?? 0);
    if (move.current)
      enter(
        root.lastElementChild,
        move.current,
        Math.sign(
          menu.findIndex((x) => x[0] === space) -
            menu.findIndex((x) => x[0] === prev.current),
        ),
      );
    prev.current = space;
  }, [trail, page, space]);
  return {
    page,
    space,
    go,
    tab,
    back,
    main,
    query,
    reading: reading.current,
    pending: space !== 16 && [17, 18].includes(tabs[16]?.at(-1)?.sf ?? 0),
    previous: stack.at(-2),
  };
}
