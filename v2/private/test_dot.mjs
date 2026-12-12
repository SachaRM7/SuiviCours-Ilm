import { strict as assert } from "node:assert";
import run from "./dot.mjs";
const now = Date.now(),
  scope = {
    project: "test",
    origin: "https://site.invalid",
    module: "Séminaire",
    keywords: ["séminaire"],
    start: now - 6000,
    end: now - 1000,
  };
const hit = {
  title: "Séminaire",
  id: "a-test",
  created_at: new Date(now - 3000).toISOString(),
};
const result = (structuredContent) => ({ structuredContent });
const raw = "حروف\n".repeat(9000);
let sent = "",
  transfers = 0,
  mode = "ok",
  seen;
const tools = {
  exec_command: async ({ tty }) => {
    if (tty) {
      sent = "";
      return { session_id: 1, output: "ready" };
    }
    return { exit_code: 0, output: JSON.stringify(scope) };
  },
  write_stdin: async ({ chars }) => {
    sent += chars;
    if (!sent.endsWith("\n")) return { session_id: 1 };
    const { meeting } = JSON.parse(sent);
    if (meeting) seen = meeting;
    return { exit_code: 0, output: meeting ? "published" : "waiting" };
  },
  mcp__codex_apps__sites_get_site: async () =>
    result({
      id: scope.project,
      current_live_url: scope.origin,
      current_user_role: "owner",
      access_mode: "custom",
      access_policy: {
        allowed_groups: [],
        allowed_editors: [],
        allowed_users: [{ role: "owner" }],
        allowed_account_user_ids: ["owner"],
        external_visitor_count: 0,
      },
      siwc_bypass_bearer_token: "test",
    }),
  mcp__codex_apps__granola_search_meetings: async (q) => {
    if (q.cursor)
      return result({
        meetings: mode === "two" ? [hit, { ...hit, id: "b-test" }] : [hit],
      });
    assert(
      q.captured_by_me_only &&
        q.keywords[0] === "séminaire" &&
        q.to_date &&
        q.from_date,
    );
    return result({ meetings: [], next_cursor: "second" });
  },
  mcp__codex_apps__granola_get_meeting_transcript: async (q) => {
    assert.equal(q.meeting_id, hit.id);
    transfers++;
    if (mode === "summary") return result({ summary: "ignored" });
    return result({
      meeting_id: hit.id,
      offset: q.offset,
      total_chars: raw.length,
      transcript_version: "v1",
      transcript: raw.slice(q.offset, q.offset + 20000),
      truncated: q.offset + 20000 < raw.length,
      next_offset: q.offset + 20000 < raw.length ? q.offset + 20000 : null,
    });
  },
};
assert.equal(await run(tools), "published");
assert.equal(seen.pages.map((p) => p.text).join(""), raw);
mode = "two";
assert.equal(await run(tools), "ambiguous");
assert.equal(transfers, 3);
mode = "summary";
assert.equal(await run(tools), "interrupted");
console.log(
  "Dot isolé ✓ fenêtre, sélection unique, pagination, intégrité FR/AR, refus du résumé",
);
const xml = (text) => ({
  content: [{ type: "text", text }],
  structuredContent: null,
  isError: false,
});
tools.mcp__codex_apps__granola_search_meetings = async () =>
  xml(
    '<pagination has_more="false" total_count="0" completion_status="exhausted" /><meetings_data>Empty</meetings_data>',
  );
assert.equal(await run(tools), "waiting");
tools.mcp__codex_apps__granola_search_meetings = async () =>
  xml(
    '<pagination has_more="false" total_count="1" completion_status="exhausted" /><meetings_data><meeting id="a-test" title="Séminaire" date="' +
      hit.created_at +
      '"></meeting></meetings_data>',
  );
const transcript = "سلام & bonjour";
tools.mcp__codex_apps__granola_get_meeting_transcript = async () =>
  xml(
    '<transcript meeting_id="a-test" truncated="false" total_chars="' +
      transcript.length +
      '">سلام &amp; bonjour</transcript>',
  );
assert.equal(await run(tools), "published");
assert.equal(seen.pages[0].text, transcript);
tools.mcp__codex_apps__granola_get_meeting_transcript = async () =>
  xml("<summary>other</summary>");
assert.equal(await run(tools), "interrupted");
console.log("Enveloppes XML ✓ vide, source, refus du résumé");
