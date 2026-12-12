import { useRef, type PointerEvent } from "react";
import moves from "./atlas/moves.json";
export type Move = keyof typeof moves;
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
const active = new Set<Animation>();
function stop() {
  for (const a of active) a.cancel();
  active.clear();
}
quiet.addEventListener("change", stop);
function play(el: Element | null, frames: Keyframe[], id: Move, delay = 0) {
  if (!el || quiet.matches) return;
  const { ms, curve } = moves[id];
  const a = el.animate(frames, {
    duration: ms - delay,
    delay,
    easing: curve,
    fill: "backwards",
  });
  active.add(a);
  a.oncancel = a.onfinish = () => active.delete(a);
}
export function enter(node: Element | null, id: Move, dir = 1) {
  stop();
  if (!node || quiet.matches) return;
  const path = moves[id].trajectory;
  const panel = path === "detail" && innerWidth >= 1024;
  const x = panel ? 22 : path === "x" ? 18 * dir : path === "back" ? -10 : 0;
  const shifts: Record<string, number> = {
    x: 0,
    back: 0,
    detail: 34,
    tool: 16,
    settle: 5,
    rise: 20,
    y: 12,
  };
  const y = panel ? 0 : (shifts[path] ?? 12);
  const k = path === "tool" ? 0.98 : path === "detail" ? 0.993 : 1;
  play(
    node,
    [
      {
        transform: "translate(" + x + "px," + y + "px) scale(" + k + ")",
        opacity: path === "back" ? 0.82 : 0.55,
      },
      { transform: "none", opacity: 1 },
    ],
    id,
  );
  if (path === "detail" || path === "rise")
    play(
      node.querySelector("h1"),
      [{ transform: "translateY(7px)" }, { transform: "none" }],
      id,
      38,
    );
  if (path === "x")
    play(
      document.querySelector("nav [aria-current] svg"),
      [
        { transform: "translateY(3px) scale(.86)" },
        { transform: "translateY(-1px) scale(1.05)", offset: 0.55 },
        { transform: "none" },
      ],
      id,
    );
}
export function useHandle(close: () => void) {
  const start = useRef<{
    x: number;
    y: number;
    id: number;
    drag: boolean;
  } | null>(null);
  const block = useRef(false);
  function end(e: PointerEvent<HTMLButtonElement>, cancel = false) {
    const d = start.current;
    if (!d || d.id !== e.pointerId) return;
    start.current = null;
    const node = e.currentTarget.parentElement!;
    const transform = node.style.transform;
    node.style.transform = "";
    if (!d.drag) return;
    block.current = true;
    if (!cancel && e.clientX - d.x > Math.min(96, innerWidth * 0.2)) close();
    else if (transform)
      play(node, [{ transform }, { transform: "none" }], "M03");
  }
  return {
    onPointerDown(e: PointerEvent<HTMLButtonElement>) {
      block.current = false;
      if (!e.isPrimary || e.button !== 0 || innerWidth >= 1024) return;
      stop();
      e.currentTarget.setPointerCapture(e.pointerId);
      start.current = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        drag: false,
      };
    },
    onPointerMove(e: PointerEvent<HTMLButtonElement>) {
      const d = start.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (!d.drag && Math.abs(e.clientY - d.y) > 8) return end(e, true);
      d.drag ||= Math.abs(dx) > 7;
      if (d.drag && !quiet.matches)
        e.currentTarget.parentElement!.style.transform =
          "translateX(" + Math.max(0, Math.min(70, dx * 0.54)) + "px)";
    },
    onPointerUp: (e: PointerEvent<HTMLButtonElement>) => end(e),
    onLostPointerCapture: (e: PointerEvent<HTMLButtonElement>) => end(e, true),
    onPointerCancel: (e: PointerEvent<HTMLButtonElement>) => end(e, true),
    onClick: (e: { detail: number }) => {
      if (!block.current || e.detail === 0) close();
      block.current = false;
    },
  };
}
