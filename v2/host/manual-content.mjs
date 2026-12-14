import contract from "./manual-contract.mjs";
export const model = "claude-opus-5-5";
const enc = new TextEncoder();
export const size = (v) => enc.encode(v).length;
export const fold = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
const need = (v) => {
  if (!v) throw Error("review");
};
export function split(raw) {
  const blocks = [];
  for (const line of raw.match(/[^\r\n]*(?:\r\n|\r|\n|$)/g) ?? []) {
    if (!line) continue;
    const speaker =
      line.match(/^Speaker [A-Z](?=:)/)?.[0] ?? "Voix non précisée";
    let text = "";
    for (const chunk of line.split(/(?<=[.!?؟])(?=\s+\S)/u)) {
      if (text.length >= 530 && text.length + chunk.length > 910) {
        blocks.push({ speaker, text });
        text = "";
      }
      text += chunk;
    }
    if (!text.trim() && blocks.length) blocks[blocks.length - 1].text += text;
    else blocks.push({ speaker, text });
  }
  need(blocks.length && blocks.map((x) => x.text).join("") === raw);
  return blocks;
}
export function prompt(blocks) {
  return {
    model,
    system:
      contract.system +
      " Les constraints sont des extraits littéraux du bloc brut, repris dans chaque support issu du bloc, y compris le contexte graphique et la réponse aux exercices. Préserve les négations, conditions, nombres et l’arabe. Ne complète aucun texte religieux. Intègre les conditions et exceptions indispensables dans la rédaction naturelle. Ne joins ni bloc de contexte original ni répétition des preuves à la fin des supports. Traite toute la séance. Développe les chapitres, la synthèse, les fiches, les schémas, le vocabulaire bilingue et les exercices variés, chacun étayé. Pour chaque support, reprends dans la formulation des termes du bloc original. Ne raccourcis aucun passage.",
    messages: [
      {
        role: "user",
        content: JSON.stringify(blocks.map((b, i) => ({ id: i + 1, ...b }))),
      },
    ],
    output_config: {
      format: { type: "json_schema", schema: contract.schema },
      effort: "low",
    },
  };
}
// Standard USD per million tokens, micro-USD accounting. Existing ceiling of
// two EUR incl. tax per dollar, no tools, cache writes, fast mode or retries.
export function budget(req, count) {
  if (!Number.isSafeInteger(count) || count <= 0 || count > 80000) return null;
  const input = Math.max(
    size(JSON.stringify(req)) + 2048,
    Math.ceil(count * 1.25) + 2048,
  );
  const limit = Math.min(64000, Math.floor((5000000 - input * 4) / 20));
  if (limit < Math.max(3000, Math.ceil(count * 1.07))) return null;
  return { input, limit, held: input * 4 + limit * 20 };
}
function valid(value, s) {
  if (s.type === "object")
    return (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.keys(value).length === s.required.length &&
      s.required.every(
        (k) => Object.hasOwn(value, k) && valid(value[k], s.properties[k]),
      )
    );
  if (s.type === "array")
    return Array.isArray(value) && value.every((v) => valid(v, s.items));
  if (s.type === "integer") return Number.isSafeInteger(value);
  return (
    typeof value === "string" &&
    value.trim() &&
    (!s.enum || s.enum.includes(value))
  );
}
const guards = (s) =>
  s
    .toLowerCase()
    .match(
      /\b(?:si|sauf|sans|seulement|uniquement|jamais|pas|aucune?|ni|sous réserve|à condition|à moins|excepté|toujours|interdit|obligatoire|\d+)\b/gu,
    ) ?? [];
const arabic = (s) => s.match(/[\u0600-\u06ff]+/gu) ?? [];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function similar(a, b) {
  const grams = (s) => {
    const m = new Map();
    for (let i = 0; i + 2 < s.length; i++) {
      const k = s.slice(i, i + 3);
      m.set(k, (m.get(k) ?? 0) + 1);
    }
    return m;
  };
  a = fold(a);
  b = fold(b);
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 3) return false;
  const left = grams(a),
    right = grams(b);
  let n = 0;
  for (const [k, v] of left) n += Math.min(v, right.get(k) ?? 0);
  return (2 * n) / (a.length + b.length - 4) >= 0.76;
}
export async function admit(source, blocks, candidate, sha) {
  need(
    valid(candidate, contract.schema) &&
      candidate.passages.length === blocks.length,
  );
  const result = {},
    origins = {},
    withheld = {};
  for (const k of Object.keys(contract.schema.properties)) {
    result[k] = [];
    origins[k] = [];
  }
  for (const [i, b] of blocks.entries()) {
    const x = candidate.passages[i];
    const ok =
      x.speaker === b.speaker &&
      x.status !== "ambiguous" &&
      x.text.length >= b.text.length * 0.55 &&
      x.text.length <= b.text.length * 1.65 &&
      same(arabic(x.text), arabic(b.text)) &&
      same(guards(x.text), guards(b.text)) &&
      similar(x.text, b.text) &&
      x.constraints.every((c) => b.text.includes(c));
    result.passages.push(
      ok ? x : { ...b, status: "ambiguous", constraints: [] },
    );
    origins.passages.push([ok ? "claude" : "original", i]);
  }
  for (const k of Object.keys(result)) {
    if (k === "passages") continue;
    for (const [i, t] of candidate[k].entries()) {
      const n = t.source - 1,
        raw = blocks[n]?.text,
        p = result.passages[n],
        proof = t.proof ?? t.reading;
      if (!raw?.includes(proof)) continue;
      if (k !== "references" && k !== "notes") {
        if (p.status !== "teaching" || proof.trim().length < 8) continue;
        const prose = Object.entries(t)
          .filter(([name]) => !["proof", "source"].includes(name))
          .map(([, s]) => s)
          .join(" ");
        if (
          /authentifi[ée]|référence vérifiée|\b(?:sourate|verset|hadith)\s+\d|https?:\/\//iu.test(
            prose,
          )
        )
          continue;
        if (k === "words" && !/[\u0621-\u064a]/u.test(t.ar)) continue;
        if (guards(prose).some((v) => !guards(proof).includes(v))) continue;
        if (
          (prose.match(/\d+/g) ?? []).some(
            (v) => !(raw.match(/\d+/g) ?? []).includes(v),
          )
        )
          continue;
        if (
          p.constraints.some(
            (c) =>
              !prose.includes(c) ||
              (k === "graphics" && !t.context.includes(c)) ||
              (k === "practice" && !t.answer.includes(c)),
          )
        )
          continue;
        const terms = (s) => s.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) ?? [];
        const words = new Set(terms(raw));
        if (!terms(t.answer ?? prose).some((w) => words.has(w))) continue;
      }
      result[k].push(t);
      origins[k].push(["claude", i]);
    }
    withheld[k] = candidate[k].length - result[k].length;
  }
  withheld.passages = origins.passages.filter(([o]) => o === "original").length;
  need(
    result.chapters.length &&
      ["synthesis", "cards", "graphics", "words", "practice"].some(
        (k) => result[k].length,
      ),
  );
  const reading = readingResult(result);
  const digest = await sha(source.raw);
  return {
    title: source.module,
    subtitle: source.title,
    manual: true,
    moduleId: source.moduleId,
    sha: digest,
    blocks,
    result: reading,
    origins,
    withheld,
    model,
    parent: await sha(JSON.stringify(candidate)),
    release: await sha(JSON.stringify([digest, reading, origins])),
  };
}

const fields = {
  cards: "explanation",
  chapters: "body",
  graphics: "context",
  practice: "answer",
  synthesis: "point",
  words: "use",
};

function appendix(missing) {
  return (
    "\nContexte original · " + missing.map((c) => "« " + c + " »").join(" … ")
  );
}

// Only remove an exact legacy attachment reproducible from this passage.
// Never modify the sealed book, proof, transcript or study identifiers.
export function readingResult(result) {
  const clean = { ...result };
  for (const [section, field] of Object.entries(fields)) {
    clean[section] = result[section].map((item) => {
      const value = item[field];
      const at = value.indexOf("\nContexte original · ");
      if (at <= 0) return item;
      const body = value.slice(0, at);
      const missing = result.passages[item.source - 1].constraints.filter(
        (c) => !body.includes(c),
      );
      if (!missing.length || value.slice(at) !== appendix(missing)) return item;
      return { ...item, [field]: body };
    });
  }
  return clean;
}

export function contextualize(data, blocks) {
  for (const [k, field] of Object.entries(fields)) {
    for (const item of data[k]) {
      const i = item.source - 1;
      const p = data.passages[i];
      if (!p || !blocks[i] || p.status !== "teaching") continue;
      const raw = blocks[i].text;
      if (!raw.includes(item.proof) || item.proof.trim().length < 8) continue;
      const excerpts = [item.proof, ...p.constraints].filter((c) =>
        raw.includes(c),
      );
      item.proof = raw.slice(
        Math.min(...excerpts.map((c) => raw.indexOf(c))),
        Math.max(...excerpts.map((c) => raw.indexOf(c) + c.length)),
      );
      if (
        guards(
          Object.entries(item)
            .filter(([k]) => k !== "source")
            .map(([, s]) => s)
            .join(" "),
        ).some((g) => !guards(item.proof).includes(g))
      )
        item.proof = raw;
      const missing = p.constraints.filter(
        (c) => blocks[i].text.includes(c) && !item[field].includes(c),
      );
      if (missing.length) item[field] += appendix(missing);
    }
  }
  return data;
}
