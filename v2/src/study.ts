import type { Edition, Entry, Mark, Resource } from "./corpus";
import type { Model } from "./store";
import type { ReactNode } from "react";
import type { Catalog } from "./domain";
import type { useNavigation } from "./navigation";
import type { Move } from "./motion";
export type Study = {
  data: Catalog;
  model: Model;
  book: Edition;
  entries: Entry[];
  refresh: (m?: Model) => void;
  put: (mark: Mark, entry?: Entry, remove?: boolean, id?: string) => boolean;
  edit: (
    r: Resource,
    action: "note" | "knowledge" | "favorite",
    item?: Entry,
  ) => void;
  message: (text: string) => void;
  nav: ReturnType<typeof useNavigation>;
  show: (title: string, body: ReactNode, move?: Move) => void;
  close: () => void;
  unavailable: (title: string) => void;
  start: () => void;
};
export function label(c: Catalog) {
  return (
    "Séance " +
    String(c.lesson.number ?? 4).padStart(2, "0") +
    " · v" +
    c.lesson.version
  );
}
