import { key } from "./domain.ts";
import type {
  StudyPort,
  Catalog,
  Module,
  Identity,
  Fragment,
} from "./domain.ts";
export const scenarios = {
  normal: "Lecture libre",
  long: "Titre long",
  partial: "Publication partielle",
  suspended: "Supports suspendus",
  old: "Version ancienne",
  empty: "Bibliothèque vide",
  loading: "Chargement en attente",
  error: "Erreur de lecture",
  denied: "Accès refusé",
};
export type Scenario = keyof typeof scenarios;
export const moduleName = "Méthodologie d’étude";
export const longTitle =
  "Organiser les connaissances et distinguer les exemples";
const subjects = ["Méthode", "Langue", "Lecture"];
const modules: Module[] = (
  [
    [0, moduleName, "4 séances · Prochaine le 15 déc.", 0, "A", 0],
    [1, "Lire un texte bilingue", "19 déc. · Première séance", 1, "B", 4],
    [2, "Repères de lecture", "3 séances · Fonds historique", 2, "A", 5],
    [0, "Les mots du cours", "2 séances · Prochaine le 18 déc.", 1, "B", 3],
    [
      0,
      "Lire et annoter un passage",
      "2 séances · Prochaine le 20 déc.",
      2,
      "A",
      1,
    ],
    [1, "De l’écoute à l’écrit", "22 déc. · Première séance", 0, "A", 2],
    [2, "Le carnet bilingue", "2 séances · Textes conservés", 1, "B", 6],
  ] as const
).map(([state, title, description, subject, group, cover], i) => ({
  id: "module-" + i,
  state,
  title,
  description,
  subject: subjects[subject],
  group: "Groupe " + group,
  cover,
}));
const definition =
  "Une définition précise ce qui caractérise une notion et permet de la distinguer des notions voisines.";
const chapters: Fragment[] = [
  {
    part: 1,
    title: "Organiser les connaissances",
    paragraphs: [
      "Pour organiser ses connaissances, on peut partir du terme, préciser son sens dans le cours, puis retrouver les exemples donnés.",
      "La notion, sa définition et son illustration ont chacune une fonction. Les distinguer permet de retrouver le fil d’une explication.",
    ],
  },
  {
    part: 2,
    title: "Définir une notion",
    arabic: "التَّعْرِيفُ يُبَيِّنُ مَعْنَى الْمَفْهُومِ، وَالْمِثَالُ يُوَضِّحُهُ.",
    paragraphs: [
      definition,
      "La définition التعريف précise le sens de la notion المفهوم. L’exemple المثال vient ensuite l’illustrer.",
      "Un cas concret aide à comprendre une idée. Il ne suffit pas à lui seul pour en donner une définition. En relisant, on distingue les deux rôles et on conserve les limites données dans le cours.",
      "Pour retrouver une distinction, on note d’abord le mot employé, puis la fonction du passage. On peut alors revenir à la formulation retenue dans le cours.",
    ],
  },
  {
    part: 3,
    title: longTitle,
    paragraphs: [
      "On peut relier un terme à une courte définition puis conserver un exemple à proximité. Les deux éléments restent distincts lorsqu’on revient à ses notes.",
    ],
  },
];
export function fixture(s: Scenario): Catalog {
  const partial = s === "partial",
    version = s === "old" ? 1 : 2;
  const id: Identity = {
    professor: "groupe-a",
    module: "module-0",
    course: "module-0-4",
    source: "original-04",
    revision: 1,
  };
  const fragments = structuredClone(
    chapters.filter((p) => s !== "suspended" && (!partial || p.part === 2)),
  );
  if (version === 1)
    fragments[1].paragraphs[0] = definition.toLowerCase().slice(0, -1);
  const parent = key(id) + "@" + version + "/2";
  return {
    schema: "ilm.read/1",
    modules: s === "empty" ? [] : structuredClone(modules),
    canRead: s !== "denied",
    current: 2,
    partial,
    lesson: {
      id,
      title: "Définir et distinguer les notions",
      version,
      partCount: chapters.length,
      fragments,
      definition: version === 1 ? fragments[1].paragraphs[0] : definition,
      term: "التعريف",
      question: "À quoi sert une définition ?",
      hint: "Pensez aux notions proches.",
      reference: "unspecified",
      documents: (
        ["course", "term", "summary", "sheet", "recall"] as const
      ).map((kind) => ({
        kind,
        revision: version,
        parents:
          kind === "course"
            ? fragments.map((p) => key(id) + "@" + version + "/" + p.part)
            : [parent],
        voice: kind === "course" || kind === "term" ? "teacher" : "derived",
        status:
          s === "suspended" ||
          (version === 1 && kind !== "course" && kind !== "term")
            ? "deferred"
            : "available",
      })),
    },
  };
}
export function localAdapter(s: Scenario): StudyPort {
  return {
    contract: "ilm.read/1",
    async load(signal) {
      signal.throwIfAborted();
      if (s === "error") throw Error("Lecture locale interrompue");
      if (s === "loading")
        await new Promise((_, reject) =>
          signal.addEventListener("abort", () => reject(signal.reason), {
            once: true,
          }),
        );
      signal.throwIfAborted();
      return fixture(s);
    },
  };
}
