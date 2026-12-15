import overlay from "./editorial.mjs";
const fields = {
  cards: ["concept", "explanation"],
  graphics: ["title", "left", "relation", "right", "context"],
  synthesis: ["point"],
  practice: ["question", "answer", "criteria", "explanation"],
};
export async function edited(book, version, open) {
  const ref = book.manual ? book.sha : version;
  const entry =
    Array.isArray(overlay) &&
    overlay.find((x) => x.startsWith(ref.slice(0, 12) + "@"));
  if (!entry) return book;
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(ref.match(/../g), (x) => parseInt(x, 16)),
    "AES-GCM",
    false,
    ["decrypt"],
  );
  const edits = JSON.parse(await open(key, "reading-v1", entry.slice(13)));
  const view = structuredClone(book);
  view.previous = {};
  for (const [section, index, source, values] of edits) {
    const item = view.result[section]?.[index];
    if (
      !item ||
      item.source !== source ||
      fields[section].length !== values.length
    )
      return book;
    view.previous[section + ":" + index] = fields[section].map((k) => item[k]);
    fields[section].forEach((field, i) => (item[field] = values[i]));
    view.origins[section][index] = ["editorial", index];
  }
  return view;
}
