// Imported exclusively in the loopback process and tests.
import { fixture } from "./fixtures.ts";
import type { Scenario } from "./scenarios.ts";
import {
  bookId,
  decode,
  ref,
  required,
  validChange,
  check,
  byAnchor,
  type Change,
  type Projection,
  type Edition,
  type Family,
  type Entry,
} from "./corpus.ts";
export type State = {
  account: string;
  epoch: number;
  blocked: string[];
  revoked: boolean;
  entries: Entry[];
  receipts: { op: string; command: Change; rev: number }[];
};
export function fresh(account: string): State {
  return {
    account,
    epoch: 1,
    blocked: [],
    revoked: false,
    entries: [],
    receipts: [],
  };
}
const extra: [number, string, string, string, string, string][] = [
  [
    0,
    "Ordonner ses notes",
    "الترتيب",
    "L’ordre",
    "at-tartīb",
    "Une note s’organise autour d’une idée et de son origine.",
  ],
  [
    0,
    "Lire les exemples",
    "المثال",
    "L’exemple",
    "al-mithāl",
    "Un exemple illustre un cas particulier sans établir une règle générale.",
  ],
  [
    0,
    "Relever les termes",
    "المفهوم",
    "La notion",
    "al-mafhūm",
    "Une notion désigne ce que l’on cherche à comprendre.",
  ],
  [
    2,
    "Entrer dans le texte",
    "العنوان",
    "Le titre",
    "al-ʿunwān",
    "Le titre annonce le sujet et invite à vérifier le contenu.",
  ],
  [
    2,
    "Repérer une transition",
    "الرابط",
    "Le lien",
    "ar-rābiṭ",
    "Une transition relie deux idées successives.",
  ],
  [
    2,
    "Suivre une explication",
    "الشرح",
    "L’explication",
    "ash-sharḥ",
    "Une explication précise une idée par étapes.",
  ],
  [
    3,
    "Une définition en contexte",
    "التعريف",
    "La définition",
    "at-taʿrīf",
    "Le sens d’une définition dépend du passage étudié.",
  ],
  [
    3,
    "Reconnaître un mot",
    "الكلمة",
    "Le mot",
    "al-kalima",
    "Un mot peut avoir plusieurs sens selon son contexte.",
  ],
  [
    4,
    "Retrouver un passage",
    "النص",
    "Le texte",
    "an-naṣṣ",
    "Pour retrouver un passage, on indique le texte et sa partie.",
  ],
  [
    4,
    "Délimiter une remarque",
    "الملاحظة",
    "La remarque",
    "al-mulāḥaẓa",
    "Une remarque personnelle reste distincte du texte cité.",
  ],
  [
    6,
    "Relire dans deux langues",
    "اللغة",
    "La langue",
    "al-lugha",
    "Une traduction signale la langue du texte de départ.",
  ],
  [
    6,
    "Comparer les écritures",
    "الكتابة",
    "L’écriture",
    "al-kitāba",
    "Le sens de lecture dépend de l’écriture employée.",
  ],
];
function edition(old: boolean, other?: (typeof extra)[number]): Edition {
  const a = fixture(old ? "old" : "normal").lesson;
  const [mod, title, word, label, latin, definition] = other ?? [
    0,
    a.title,
    a.term,
    "La définition",
    "at-taʿrīf",
    a.definition,
  ];
  const number = other
    ? extra.slice(extra.indexOf(other)).filter((x) => x[0] === mod).length
    : 4;
  const version = old || other ? 1 : 2;
  const id = other
    ? {
        professor: [3, 6].includes(mod) ? "groupe-b" : "groupe-a",
        module: "module-" + mod,
        course: "module-" + mod + "-" + number,
        source: "original-" + mod + "-" + number,
        revision: 1,
      }
    : a.id;
  const e: Edition = {
    id,
    version,
    current: other ? 1 : 2,
    title,
    date: other ? number + " novembre 2026" : "10 décembre 2026",
    number,
    count: 3,
    revisions: {
      course: version,
      original: 1,
      sheet: 4,
      term: 2,
      recall: 3,
      summary: 5,
      image: 1,
    },
    items: [],
  };
  function add(kind: Family, part: number, name: string, ...body: string[]) {
    e.items.push({
      kind,
      part,
      title: name,
      body,
      revision: e.revisions[kind],
      parents: required(e, kind, part),
    });
  }
  for (const f of a.fragments) {
    const name = other
      ? ["Entrée en matière", title, "À retenir"][f.part - 1]
      : f.title;
    const body = other
      ? [
          [title + " · Repérez le terme et son contexte."],
          [definition, label + " · " + word + " · " + latin],
          [
            "À la relecture, cherchez dans le passage ce qui caractérise « " +
              label.toLowerCase() +
              " ».",
          ],
        ][f.part - 1]
      : [
          f.paragraphs[0],
          ...(f.arabic ? [f.arabic] : []),
          ...f.paragraphs.slice(1),
        ];
    const raw = other ? body : fixture("normal").lesson.fragments[f.part - 1];
    add(
      "original",
      f.part,
      "Transcription · " + name,
      ...(Array.isArray(raw)
        ? raw
        : [...raw.paragraphs, ...(raw.arabic ? [raw.arabic] : [])]),
    );
    add("course", f.part, name, ...body);
  }
  add("term", 2, word, definition, label + " · " + latin);
  if (!old) {
    add(
      "summary",
      2,
      other ? title : "Organiser les connaissances",
      definition,
      other
        ? "Repère du cours · " + label
        : "Un exemple en illustre un cas particulier.",
    );
    add(
      "sheet",
      2,
      label,
      label + " · " + word,
      ...(other
        ? []
        : ["Notion · المفهوم", "Ce que l’on cherche à comprendre."]),
      definition,
      "Repère de lecture · " + latin,
    );
    add(
      "image",
      2,
      other ? "Du mot à son sens" : "De la notion à l’exemple",
      word,
      label,
      definition,
      ...(other ? [] : ["La notion est illustrée par un exemple · المثال."]),
    );
    if (!other) add("recall", 2, a.question, definition, a.hint);
  }
  return e;
}
export function publish(state: State, scenario: Scenario) {
  const { account, epoch } = state,
    none = state.revoked || scenario === "denied" || scenario === "empty";
  const modules = none
    ? []
    : fixture("normal").modules.map((m) => ({
        ...m,
        professor: m.group === "Groupe A" ? "groupe-a" : "groupe-b",
      }));
  const books = none
    ? []
    : [
        edition(false),
        edition(true),
        ...extra.map((row) => edition(false, row)),
      ];
  const src = decode(
    {
      schema: "ilm.read/2",
      account,
      epoch,
      expires: Date.now() + 86400000,
      modules,
      books,
    },
    account,
  );
  const accepted = new Set<string>();
  for (const e of src.books) {
    const main = e.id.module === "module-0" && e.number === 4;
    e.items = e.items.filter((r) => {
      const anchor = ref(e, r.kind, r.part);
      if (
        state.blocked.includes(anchor) ||
        state.blocked.includes(bookId(e)) ||
        (main &&
          (scenario === "suspended" ||
            (scenario === "partial" && r.part !== 2)))
      )
        return false;
      if (!r.parents.every((p) => accepted.has(p))) return false;
      accepted.add(anchor);
      return true;
    });
  }
  return decode(src, account);
}
export function snapshot(state: State, scenario: Scenario) {
  const data = publish(state, scenario);
  return {
    data,
    entries: state.entries.filter((x) => byAnchor(data, x.value.anchor)),
  };
}
export function execute(
  state: State,
  scenario: Scenario,
  input: unknown,
  extended?: Projection,
  accept?: (s: State, c: Projection, a: Change) => boolean,
) {
  try {
    const c = extended ?? publish(state, scenario);
    const a = validChange(input, c);
    if (a.value.kind === "practice") check(accept);
    const seen = state.receipts.find((x) => x.op === a.op);
    if (seen) {
      check(JSON.stringify(seen.command) === JSON.stringify(a));
      return { status: "replayed", rev: seen.rev };
    }
    if (a.value.kind === "practice" && !accept!(state, c, a))
      return { status: "conflict" };
    const prev = state.entries.find((x) => x.id === a.id);
    if (a.base !== (prev?.rev ?? 0) || a.parent !== (prev?.op ?? null))
      return { status: "conflict" };
    check(
      !prev ||
        (!prev.removed &&
          prev.value.anchor === a.value.anchor &&
          prev.value.kind === a.value.kind),
    );
    check(!a.remove || prev);
    const rev = a.base + 1;
    state.entries = [
      ...state.entries.filter((e) => e.id !== a.id),
      {
        id: a.id,
        op: a.op,
        parent: a.parent,
        rev,
        value: a.value,
        removed: a.remove,
      },
    ];
    state.receipts.push({ op: a.op, command: a, rev });
    return { status: "confirmed", rev };
  } catch {
    return { status: "refused" };
  }
}
