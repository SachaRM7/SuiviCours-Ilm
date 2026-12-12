import { type Glyph } from "./ui";
type Block = { speaker: string; text: string };
export type Link = { source: number; proof: string };
export type Products = {
  passages: (Block & { status: string; constraints: string[] })[];
  notes: { source: number; reading: string; caution: string }[];
  synthesis: (Link & { point: string })[];
  chapters: (Link & { title: string; body: string })[];
  cards: (Link & { concept: string; explanation: string })[];
  words: (Link & { ar: string; fr: string; use: string })[];
  graphics: (Link & {
    title: string;
    left: string;
    relation: string;
    right: string;
    context: string;
  })[];
  practice: (Link & {
    question: string;
    answer: string;
    criteria: string;
    explanation: string;
  })[];
  references: Link[];
};
export type Edition = {
  sha: string;
  blocks: Block[];
  result?: Products;
  model?: string;
  title?: string;
  subtitle?: string;
  editorial?: boolean;
  release?: string;
  parent?: string;
  origins?: Record<keyof Products, ["claude" | "codex" | "original", number][]>;
};
export const choices: [keyof Omit<Products, "notes">, string, Glyph][] = [
  ["chapters", "Cours structuré", "book"],
  ["synthesis", "Synthèse", "page"],
  ["cards", "Fiches de connaissances", "cards"],
  ["graphics", "Schémas", "tree"],
  ["words", "Vocabulaire", "lang"],
  ["practice", "Exercices et révision", "compass"],
  ["references", "Références citées", "tag"],
  ["passages", "Transcription corrigée", "pen"],
];
