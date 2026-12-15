import { tutorRequest, feedbackOf, tutorModel } from "./tutor.mjs";
import { stages, pedagogy } from "./pedagogy.mjs";

let passed = 0;
function expect(v) {
  if (!v) throw Error("failed check " + (passed + 1));
  passed++;
}
function rejects(fn) {
  let failed = false;
  try {
    fn();
  } catch {
    failed = true;
  }
  expect(failed);
}

const question = "Une graine germe-t-elle toujours ?";
const passage = "Une graine peut germer si elle reçoit assez d’eau.";
const book = {
  blocks: [{ text: passage }, { text: "Autre leçon" }],
  result: {
    practice: [
      {
        source: 1,
        proof: passage,
        question,
        answer: "Cela dépend de l’eau.",
        criteria: "Repérer la condition.",
      },
    ],
  },
  notebook: "Note personnelle à exclure",
};
const answer = "Il lui faut de l’eau. الماء";
const req = tutorRequest(book, 0, answer);
expect(req.model === tutorModel);
expect(req.messages.length === 1 && req.messages[0].role === "user");
const data = JSON.parse(req.messages[0].content);
expect(data.question === question && data.reponse === answer);
expect(data.passage === passage);
expect(!JSON.stringify(req).includes(book.notebook));
expect(!JSON.stringify(req).includes(book.blocks[1].text));
expect(
  stages.split("\n").length === 6 && pedagogy.includes("Aucun quota"),
);
rejects(() => tutorRequest(book, 0, " "));
rejects(() => tutorRequest(book, 0, "a".repeat(3001)));
rejects(() => tutorRequest(book, 99, answer));

const normal = {
  niveau: "compris",
  acquis: "Tu as repéré la condition.",
  precision: "Tu ne présentes pas la germination comme certaine.",
  relance: "Que peut-on conclure si le sol est sec ?",
  preuve: "si elle reçoit assez d’eau",
};
const result = (fields = {}, extra = {}) => ({
  role: "assistant",
  model: tutorModel,
  stop_reason: "end_turn",
  content: [{ type: "text", text: JSON.stringify({ ...normal, ...fields }) }],
  ...extra,
});
for (const niveau of ["compris", "partiel", "confusion", "indéterminé"])
  expect(feedbackOf(result({ niveau }), passage).niveau === niveau);
for (const fields of [
  { niveau: "100%" },
  { preuve: "assez de lumière" },
  { preuve: "si" },
  { note: 20 },
  { precision: "" },
  { relance: undefined },
])
  rejects(() => feedbackOf(result(fields), passage));
for (const meta of [
  { role: "user" },
  { model: "autre" },
  { stop_reason: "max_tokens" },
  { content: [] },
  { content: [{ type: "text", text: "{" }] },
])
  rejects(() => feedbackOf(result({}, meta), passage));
console.log(passed + " checks passed");
