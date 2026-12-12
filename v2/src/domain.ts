// Read contract for the local slice. Complete resource identities, no implicit latest.
export type Identity = Readonly<{
  professor: string;
  module: string;
  course: string;
  source: string;
  revision: number;
}>;
export type Fragment = Readonly<{
  part: number;
  title: string;
  paragraphs: string[];
  arabic?: string;
}>;
export type DocumentKind = "course" | "summary" | "sheet" | "recall" | "term";
export type DocumentRef = Readonly<{
  kind: DocumentKind;
  revision: number;
  parents: string[];
  voice: "teacher" | "derived";
  status: "available" | "deferred" | "missing";
}>;
export type Lesson = Readonly<{
  id: Identity;
  title: string;
  version: number;
  number?: number;
  partCount: number;
  fragments: Fragment[];
  documents: DocumentRef[];
  reference: "unverified" | "unspecified";
  term: string;
  definition: string;
  question: string;
  hint: string;
}>;
export type Module = Readonly<{
  id: string;
  title: string;
  description: string;
  state: number;
  group: string;
  subject: string;
  cover: number;
}>;
export type Catalog = Readonly<{
  schema: "ilm.read/1";
  modules: Module[];
  lesson: Lesson;
  current: number;
  canRead: boolean;
  partial: boolean;
}>;
export interface StudyPort {
  readonly contract: "ilm.read/1";
  load(signal: AbortSignal): Promise<Catalog>;
}
export function key(id: Identity) {
  return JSON.stringify([
    id.professor,
    id.module,
    id.course,
    id.source,
    id.revision,
  ]);
}
export function documentFor(c: Catalog, kind: DocumentKind) {
  const l = c.lesson;
  if (
    c.canRead !== true ||
    ![l.id.professor, l.id.module, l.id.course, l.id.source].every(
      (v) => typeof v === "string" && v.trim(),
    ) ||
    ![l.id.revision, l.version, c.current].every(
      (v) => Number.isSafeInteger(v) && v > 0,
    ) ||
    !l.fragments.every(
      (p) =>
        Number.isSafeInteger(p.part) &&
        p.part > 0 &&
        p.paragraphs.length &&
        p.paragraphs.every((t) => t.trim()),
    ) ||
    new Set(l.fragments.map((p) => p.part)).size !== l.fragments.length ||
    !["unverified", "unspecified"].includes(l.reference) ||
    !["course", "summary", "sheet", "recall", "term"].includes(kind) ||
    (kind !== "course" &&
      !l.definition.trim() &&
      (l.id.professor !== "T" || kind === "term")) ||
    (kind === "recall" && (!l.question.trim() || !l.hint.trim())) ||
    ((kind === "term" || (kind === "sheet" && l.id.professor !== "T")) &&
      !l.term.trim()) ||
    !Number.isSafeInteger(l.partCount) ||
    l.partCount < 1 ||
    (c.partial
      ? l.fragments.length >= l.partCount
      : l.fragments.length !== l.partCount) ||
    l.fragments.some((p) => p.part > l.partCount) ||
    c.schema !== "ilm.read/1" ||
    l.version > c.current ||
    c.modules.filter((m) => m.id === l.id.module).length !== 1
  )
    return;
  const byKind = l.documents.filter((x) => x.kind === kind);
  const doc = byKind[0];
  if (
    byKind.length !== 1 ||
    doc.voice !==
      (kind === "course" || kind === "term" ? "teacher" : "derived") ||
    new Set(doc.parents).size !== doc.parents.length ||
    (kind === "course" && doc.parents.length !== l.fragments.length) ||
    doc.status !== "available" ||
    doc.revision !== l.version ||
    !doc.parents.length
  )
    return;
  const allowed = new Set(
    l.fragments.map((p) => key(l.id) + "@" + l.version + "/" + p.part),
  );
  if (!doc.parents.every((p) => allowed.has(p))) return;
  return doc;
}
export function canOpen(c: Catalog, kind: DocumentKind, part: number) {
  if (kind === "term" && c.lesson.id.professor === "T")
    return (
      part === 2 &&
      !!documentFor(c, kind) &&
      !!documentFor(c, "course") &&
      c.lesson.fragments.some((p) => p.part === 1)
    );
  return (
    !!documentFor(c, kind)?.parents.includes(
      key(c.lesson.id) + "@" + c.lesson.version + "/" + part,
    ) &&
    !!documentFor(c, "course") &&
    c.lesson.fragments.some((p) => p.part === part)
  );
}
export type Attempt = {
  id: number;
  identity: string;
  version: number;
  help: boolean;
  result?: "Retrouvé" | "En partie" | "À revoir" | "Non évalué";
};
export function record(
  c: Catalog,
  attempt: Attempt,
  previous: Attempt[],
  result: NonNullable<Attempt["result"]>,
) {
  if (
    !canOpen(c, "recall", 2) ||
    attempt.identity !== key(c.lesson.id) ||
    attempt.version !== c.lesson.version ||
    !Number.isSafeInteger(attempt.id) ||
    attempt.id < 1 ||
    attempt.result !== undefined ||
    previous.some((t) => t.id === attempt.id)
  )
    return previous;
  return [...previous, { ...attempt, result }];
}
