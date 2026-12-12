import type { ReactNode } from "react";
import type { Catalog } from "./domain";
import type { useNavigation } from "./navigation";
import type { Move } from "./motion";
export type Study = {
  data: Catalog;
  nav: ReturnType<typeof useNavigation>;
  show: (title: string, body: ReactNode, move?: Move) => void;
  close: () => void;
  unavailable: (title: string) => void;
  start: () => void;
};
export function label(c: Catalog) {
  return "Séance 04 · v" + c.lesson.version;
}
