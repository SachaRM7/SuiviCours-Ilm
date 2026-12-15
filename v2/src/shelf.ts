import {
  bookId,
  ref,
  type Edition,
  type Family,
  type Projection,
  type Resource,
} from "./corpus";
import { choices, type Edition as Reviewed } from "./Edition";
export type Book = Required<Omit<Reviewed, "editorial">> & {
  withheld?: Record<string, number>;
  previous?: Record<string, string[]>;
};
export type Section = "blocks" | (typeof choices)[number][0];
export type Kind = "note" | "star" | "read" | "position" | "attempt";
export type Event = { at: string; kind: Kind; value: string };
export type Entry = { op: string; seq: number; time: number; event: Event };
export type Session = {
  tutor?: boolean;
  assisted?: boolean;
  catalog: { version: string; subtitle: string }[];
  book: Book;
  version: string;
  entries: Entry[];
};
export type Item = {
  section: Section;
  i: number;
  at: string;
  title: string;
  body: string[];
  source: number;
  proof: string;
  resource: Resource;
};
export const sections = [
  ...choices,
  ["blocks", "Transcription originale", "page"] as const,
];
const families: Record<Section, Family> = {
  chapters: "course",
  synthesis: "summary",
  graphics: "image",
  words: "term",
  cards: "sheet",
  practice: "recall",
  passages: "original",
  blocks: "original",
  references: "original",
};
// D061 resources carry individual source indices. No fabricated ancestry via a fixture.
export function shelf({ book: b, version, catalog: library }: Session) {
  const r = b.result;
  const e: Edition = {
    id: {
      professor: "private",
      module: "module",
      course: b.release,
      source: b.sha,
      revision: 1,
    },
    version: 1,
    current: 1,
    title: b.subtitle,
    number: library.findIndex((x) => x.version === version) + 1,
    date: "Date non renseignée",
    count: r.chapters.length,
    revisions: {
      course: 1,
      original: 1,
      term: 1,
      summary: 1,
      sheet: 1,
      recall: 1,
      image: 1,
    },
    items: [],
  };
  const items: Item[] = [];
  for (const [section, label] of sections) {
    const entries = section === "blocks" ? b.blocks : r[section];
    entries.forEach((raw, i) => {
      const v = raw as Record<string, string> & { source?: number };
      const source = v.source ?? i + 1;
      const proof = "proof" in v ? v.proof : b.blocks[source - 1].text;
      if (!b.blocks[source - 1].text.includes(proof)) throw Error();
      const title =
        "title" in v
          ? v.title
          : "concept" in v
            ? v.concept
            : "fr" in v
              ? v.fr
              : "question" in v
                ? "Rappel " + (i + 1)
                : section === "references"
                  ? "Extrait à vérifier · " + source
                  : label + " · " + (i + 1);
      const body =
        "body" in v
          ? v.body.split("\n\n")
          : "ar" in v
            ? [v.ar, v.fr, v.use]
            : "explanation" in v
              ? "answer" in v
                ? [v.question, v.answer, v.criteria, v.explanation]
                : [v.explanation]
              : "left" in v
                ? [v.left, v.relation, v.right, v.context]
                : "point" in v
                  ? [v.point]
                  : "text" in v
                    ? [v.text]
                    : [proof];
      const kind = families[section];
      const resource = {
        kind,
        part: i + 1,
        revision: 1,
        title,
        body,
        parents: section === "blocks" ? [] : [ref(e, "original", source)],
      };
      if (!["references", "passages"].includes(section)) e.items.push(resource);
      items.push({
        section,
        i,
        at: section + ":" + i,
        title,
        body,
        source,
        proof,
        resource,
      });
    });
  }
  const catalog: Projection = {
    schema: "ilm.read/2",
    epoch: 1,
    account: "private",
    expires: Date.now() + 300000,
    modules: [
      {
        id: e.id.module,
        professor: e.id.professor,
        title: b.title,
        state: 0,
        subject: "Étude personnelle",
        group: "Privé",
        cover: 4,
        description:
          library.length === 1
            ? "1 séance · " + e.title
            : library.length + " séances",
      },
    ],
    books: [e],
  };
  return {
    catalog,
    items,
    id: bookId(e),
    version,
    book: b,
    of: (s: Section) => items.filter((x) => x.section === s),
  };
}
export function journal(entries: Entry[]) {
  const notes = new Map<string, string>(),
    stars = new Set<string>(),
    read = new Set<string>(),
    latest = new Map<string, string>(),
    history: Entry[] = [];
  let position = "";
  for (const entry of entries) {
    const { at, kind, value } = entry.event;
    if (kind === "position") position = at;
    if (kind === "star" || kind === "read") {
      const set = kind === "star" ? stars : read;
      if (value === "1") set.add(at);
      else set.delete(at);
    }
    if (kind === "note") {
      if (value) notes.set(at, value);
      else notes.delete(at);
    }
    if (kind === "attempt") {
      history.push(entry);
      latest.set(at, JSON.parse(value).rating);
    }
  }
  return { notes, stars, read, latest, history, position };
}
