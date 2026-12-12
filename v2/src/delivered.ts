import { get, ref, type Edition, type Projection } from "./corpus.ts";
import type { Exercise, Graphic, Parent } from "./learning.ts";
export const produced = (e: Edition) =>
  e.id.professor === "T" &&
  e.id.module === "M" &&
  ["M1", "M3"].includes(e.id.course);
function parent(e: Edition, c: Projection, unit: "area"): Parent {
  return {
    schema: "ilm.pu2/1",
    synthetic: true,
    account: c.account,
    ...e.id,
    unit,
    version: 1,
    voice: "teacher",
    reference: "unspecified",
    status: "available",
    epoch: c.epoch,
  };
}
export function application(
  e: Edition,
  c: Projection,
): Exercise<"area"> | undefined {
  const r = get(e, "recall");
  if (!produced(e) || !r) return;
  return {
    schema: "ilm.exercise/1",
    family: "FE-08",
    mode: "application",
    version: r.revision,
    knowledge: ref(e, "course"),
    dependencies: [parent(e, c, "area")],
    origin: "ai_application",
    block: "area",
    prompt: r.title,
    hint: "Les deux mesures sont en centimètres.",
    criteria: r.body[1].split(" · "),
    variants: [r.body[0], "3×2=" + r.body[0], "2×3=" + r.body[0]],
    explanation: get(e, "course")!.body[0],
  };
}
export function diagram(e: Edition, c: Projection): Graphic | undefined {
  const r = get(e, "image");
  if (!produced(e) || !r) return;
  const [dimensions, condition, result] = r.body;
  return {
    schema: "ilm.graphic/1",
    id: "produit",
    version: r.revision,
    kind: "diagramme",
    title: r.title,
    parent: parent(e, c, "area"),
    rows: [
      { from: 0, link: "", fr: dimensions, ar: "طُولُ الْمُسْتَطِيلِ وَعَرْضُهُ" },
      {
        from: 1,
        link: "Condition indispensable",
        fr: condition,
        ar: "الطُّولُ وَالْعَرْضُ بِوَحْدَةِ الْقِيَاسِ نَفْسِهَا",
      },
      {
        from: 2,
        link: "Sous cette condition",
        fr: result,
        ar: "مِسَاحَةُ الْمُسْتَطِيلِ = الطُّولُ × الْعَرْضُ",
      },
    ],
  };
}
