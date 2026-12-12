// Motion follows the destination. Never retain a copy of the outgoing document.
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
const activeMoves = new Set();
function haltMoves() {
  for (const anim of activeMoves) anim.cancel();
  activeMoves.clear();
}
quiet.addEventListener("change", haltMoves);
function animateAtlas(target, frames, m, delay = 0) {
  if (!target || quiet.matches || !target.animate) return;
  const animation = target.animate(frames, {
    duration: m.ms - delay,
    easing: m.curve,
    delay,
    fill: "backwards",
  });
  activeMoves.add(animation);
  animation.onfinish = animation.oncancel = () => activeMoves.delete(animation);
}
function enterMotion(a, previous = space) {
  haltMoves();
  if (quiet.matches) return;
  const root = app.querySelector("main>div:last-child");
  const lookup = (trigger) =>
    motionSpec.items.find((i) => i.trigger === trigger);
  const tab = a.startsWith("tab");
  const m =
    lookup(tab ? "tab16" : a) ||
    lookup(lab.open ? "type" : page === 8 ? "8" : "summary");
  let path = lab.open ? "tool" : m.trajectory;
  let target = lab.open ? lab : root;
  let dx = 0,
    dy = 12,
    k = 1;
  if (path === "x") {
    const order = menu.map((i) => i[0]);
    dx = 18 * Math.sign(order.indexOf(space) - order.indexOf(previous));
    dy = 0;
    const here = app.querySelector("nav [aria-current] svg");
    animateAtlas(
      here,
      [
        { transform: "translateY(3px) scale(.86)" },
        { transform: "translateY(-1px) scale(1.05)", offset: 0.55 },
        { transform: "none" },
      ],
      m,
    );
  }
  if (path === "tool") {
    dy = 16;
    k = 0.98;
  }
  if (path === "mark") {
    animateAtlas(
      root.querySelector("[data-act=fav] svg"),
      [
        { transform: "scale(.78)" },
        { transform: "scale(1.14)", offset: 0.6 },
        { transform: "none" },
      ],
      m,
    );
    target = toast;
    dy = 6;
  }
  if (path === "detail") {
    dx = innerWidth >= 1024 ? 22 : 0;
    dy = dx ? 0 : 34;
    k = 0.993;
  }
  if (path === "back") {
    dx = -10;
    dy = 0;
  }
  if (path === "map") {
    target = root.querySelector(".tree");
    dy = 0;
    k = 0.92;
  }
  if (path === "settle") {
    dy = 5;
  }
  if (path === "rise") {
    dy = 20;
  }
  if (!target) return;
  const frames = [
    {
      transform: "translate(" + dx + "px," + dy + "px) scale(" + k + ")",
      opacity: path === "back" ? 0.82 : 0.55,
    },
    { transform: "none", opacity: 1 },
  ];
  animateAtlas(target, frames, m);
  if (path === "rise" || path === "detail")
    animateAtlas(
      target.querySelector("h1"),
      [{ transform: "translateY(7px)" }, { transform: "none" }],
      m,
      38,
    );
}
function act(a) {
  a = String(a);
  const before = app.querySelector("main"),
    prev = space;
  if (a === "panLeft" || a === "panRight") {
    const map = app.querySelector(".mapWindow");
    if (map)
      map.scrollBy({
        left: (a === "panLeft" ? -1 : 1) * map.clientWidth * 0.68,
        behavior: quiet.matches ? "instant" : "smooth",
      });
    return;
  }
  dispatch(a);
  if (before !== app.querySelector("main") || lab.open) enterMotion(a, prev);
  else if (a === "dismiss") haltMoves();
}
// Only the return handle owns a horizontal drag. Vertical scroll and pinch stay native.
let drag = null;
document.addEventListener("pointerdown", (e) => {
  const button = e.target.closest(".detail .back");
  if (!button || !e.isPrimary || e.button !== 0 || innerWidth >= 1024) return;
  haltMoves();
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    node: button.closest(".detail"),
    button,
  };
  button.setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove", (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (!drag.started && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx))
    return endDrag(e, true);
  if (Math.abs(dx) > 7) drag.started = true;
  if (drag.started && !quiet.matches)
    drag.node.style.transform =
      "translateX(" + Math.max(0, Math.min(70, dx * 0.54)) + "px)";
});
function endDrag(e, cancel = false) {
  if (!drag || drag.id !== e.pointerId) return;
  const d = drag;
  drag = null;
  const transform = d.node.style.transform;
  d.node.style.transform = "";
  if (!d.started || !d.node.isConnected) return;
  const skip = (ev) => {
    ev.preventDefault();
    ev.stopImmediatePropagation();
  };
  d.button.addEventListener("click", skip, { once: true, capture: true });
  setTimeout(() => d.button.removeEventListener("click", skip, true), 0);
  if (!cancel && e.clientX - d.x > Math.min(96, innerWidth * 0.2)) act("back");
  else if (transform)
    animateAtlas(
      d.node,
      [{ transform }, { transform: "none" }],
      motionSpec.items[2],
    );
}
document.addEventListener("pointerup", (e) => endDrag(e));
for (const event of ["pointercancel", "lostpointercapture"])
  document.addEventListener(event, (e) => endDrag(e, true));
function prepareMotion(id) {
  const m = motionSpec.items.find((v) => v.id === id);
  if (lab.open) lab.close();
  toast.textContent = "";
  openScene(m.sf, m.variant);
  for (const a of m.prepare) act(a);
  haltMoves();
  return m;
}
let replayNumber = 0;
function runMotion(id) {
  const token = ++replayNumber;
  const m = prepareMotion(id);
  const before = app.querySelector("main");
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (token === replayNumber && before.isConnected) act(m.trigger);
    }),
  );
}
