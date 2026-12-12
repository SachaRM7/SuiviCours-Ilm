import type { Page } from "./navigation.ts";
import { bookId, decode, get, type Family, type Projection } from "./corpus.ts";
import routes from "../tests/routes.json" with { type: "json" };
export type Intent = { page: Page } | { error: string };
export function legacy(input: string, c: Projection, account: string): Intent {
  const fail = { error: "Lien introuvable ou accès indisponible." };
  try {
    decode(c, account);
    if (
      !/^\/(?!\/)/.test(input) ||
      [...input].some((x) => x.charCodeAt(0) < 32) ||
      /\\|%2f|%5c|\.\./i.test(input)
    )
      return fail;
    const url = new URL(input, "http://127.0.0.1");
    const segments = url.pathname.slice(1).split("/").map(decodeURIComponent);
    const route = routes.find(([key]) => {
      const shape = key.replace(/^\//, "").split("/");
      return (
        shape.length === segments.length &&
        shape.every((s, i) =>
          s.startsWith(":") ? !!segments[i] : s === segments[i],
        )
      );
    })?.[0];
    if (!route || route === "*") return fail;
    const params = url.searchParams;
    for (const k of params.keys())
      if (
        ![
          "account",
          "professor",
          "module",
          "source",
          "version",
          "revision",
          "q",
          "part",
        ].includes(k) ||
        params.getAll(k).length !== 1 ||
        !params.get(k)
      )
        return fail;
    if (params.has("account") && params.get("account") !== account) return fail;
    if (/%2e|\/\.(?:\/|$)/i.test(input.split(/[?#]/)[0])) return fail;
    if (params.has("q") && route !== "recherche" && route !== "vocabulaire")
      return fail;
    if (url.hash && !/^#part-[1-9]\d*$/.test(url.hash)) return fail;
    if (url.hash && params.has("part")) return fail;
    const part = Number(
      params.get("part") ?? (url.hash ? url.hash.slice(6) : 2),
    );
    if (!Number.isSafeInteger(part) || part < 1) return fail;
    const [area, id, type] = segments;
    const absent = {
      error: "Fonction historique conservée dans V1. Aucune action locale.",
    };
    const matches = (k: string, v: string) =>
      !params.has(k) || params.get(k) === v;
    if (!route.includes(":courseId")) {
      if (
        ["version", "source", "revision", "part"].some((k) => params.has(k)) ||
        url.hash
      )
        return fail;
      if (area === "modules") {
        if (
          !c.modules.some((m) => m.id === id) ||
          !matches("module", id) ||
          (params.has("professor") &&
            !c.modules.some(
              (m) => m.id === id && matches("professor", m.professor),
            ))
        )
          return fail;
        if (type === "a-terminer") return absent;
        if (
          type &&
          !["syntheses", "fiches", "transcriptions", "images"].includes(type)
        )
          return fail;
        return { page: { sf: 3, module: id, rayon: type } };
      }
      if (params.has("module") || params.has("professor")) return fail;
      if (
        route === "/login" ||
        route === "prompts" ||
        route === "nouveau-cours"
      )
        return absent;
      const sf = (
        {
          "/": 1,
          cours: 2,
          recherche: 9,
          revision: 16,
          vocabulaire: 10,
        } as const
      )[route as "/"];
      return sf ? { page: { sf, q: params.get("q") ?? "" } } : fail;
    }
    const found = c.books.filter(
      (e) =>
        e.id.course === id &&
        matches("professor", e.id.professor) &&
        matches("module", e.id.module) &&
        matches("source", e.id.source) &&
        (params.has("version")
          ? matches("version", String(e.version))
          : e.version === e.current),
    );
    if (found.length > 1)
      return { error: "Lien ambigu. Précisez le professeur et le module." };
    const e = found[0];
    if (!e || !e.items.length) return fail;
    const book = bookId(e);
    if (
      route.endsWith("/edit") ||
      route.endsWith("/images/new") ||
      type === "traitement" ||
      type === "prompt_image"
    )
      return absent;
    if (area === "images" && type !== "schema-1") return fail;
    const family: Family | undefined =
      area === "images"
        ? "image"
        : !type || type === "ressources" || type === "complet"
          ? "course"
          : (
              {
                synthese: "summary",
                fiche: "sheet",
                transcription_brute: "original",
                transcription_corrigee: "course",
                sources: "original",
              } as const
            )[
              type as
                | "synthese"
                | "fiche"
                | "transcription_brute"
                | "transcription_corrigee"
                | "sources"
            ];
    if (
      !family ||
      !get(e, family, part) ||
      !matches("revision", String(e.revisions[family]))
    )
      return fail;
    if (family === "original") return { page: { sf: 6, book, part } };
    if (family === "image") return { page: { sf: 7, book, part } };
    if (
      (!type || type === "ressources" || type === "complet") &&
      !url.hash &&
      !params.has("part")
    )
      return { page: { sf: 4, book } };
    return { page: { sf: 5, book, kind: family, part } };
  } catch {
    return fail;
  }
}
