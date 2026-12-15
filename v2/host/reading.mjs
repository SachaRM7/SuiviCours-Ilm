import overlay from "./editorial.mjs";
const fields = {
  cards: ["concept", "explanation"],
  graphics: ["title", "left", "relation", "right", "context"],
  synthesis: ["point"],
  practice: ["question", "answer", "criteria", "explanation"],
};
export async function edited(book, version, open) {
  if (!overlay || !overlay.startsWith(version.slice(0, 12) + "@")) return book;
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(version.match(/../g), (x) => parseInt(x, 16)),
    "AES-GCM",
    false,
    ["decrypt"],
  );
  const edits = JSON.parse(await open(key, "reading-v1", overlay.slice(13)));
  const view = structuredClone(book);
  for (const [section, index, source, values] of edits) {
    const item = view.result[section][index];
    if (item.source !== source || fields[section].length !== values.length)
      throw Error();
    fields[section].forEach((field, i) => (item[field] = values[i]));
    view.origins[section][index] = ["editorial", index];
  }
  return view;
}
