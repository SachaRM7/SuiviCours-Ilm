// One Cloud task iteration. Execute with injected tools only. No raw tool
// results, private configuration, credentials or message text in the return value.
export default async function run(tools) {
  const result = await iteration(tools);
  if (!["scheduled", "waiting", "disabled"].includes(result)) {
    // Local fail-closed latch, independent of scheduler cancellation.
    await tools.exec_command({
      cmd: "umask 077; test -d ~/.ilm-next && touch ~/.ilm-next/STOP",
    });
  }
  return result;
}
async function iteration(tools) {
  const requireOk = (ok) => {
    if (!ok) throw Error("refused");
  };
  const safe = async (result) => {
    requireOk(!result.isError);
    if (result.structuredContent) return result.structuredContent;
    requireOk(result.content.length === 1 && result.content[0].type === "text");
    return JSON.parse(result.content[0].text);
  };
  const command = "cd /workspace/Ilm/v2 && python3 -B private/next_course.py";
  const fold = (t) =>
    t
      .normalize("NFKD")
      .replace(/[ʿʾ]/gu, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, "");
  try {
    const c = await tools.exec_command({ cmd: command + " scope" });
    if (c.exit_code !== 0) return "disabled";
    const p = JSON.parse(c.output);
    const s = await safe(
      await tools.mcp__codex_apps__sites_get_site({ project_id: p.project }),
    );
    requireOk(
      s.id === p.project &&
        s.current_live_url === p.origin &&
        s.current_user_role === "owner" &&
        s.access_mode === "custom" &&
        s.access_policy.allowed_users.length === 1 &&
        s.access_policy.allowed_users[0].role === "owner" &&
        s.access_policy.allowed_groups?.length === 0 &&
        s.access_policy.allowed_account_user_ids?.length === 1 &&
        s.access_policy.allowed_editors?.length === 0 &&
        s.access_policy.external_visitor_count === 0 &&
        s.siwc_bypass_bearer_token,
    );
    async function send(meeting) {
      let r = await tools.exec_command({
        cmd: "stty raw -echo && printf 'ready\\n' && " + command + " run",
        tty: true,
        yield_time_ms: 500,
      });
      requireOk(r.session_id && r.output.trim() === "ready");
      const msg =
        JSON.stringify({
          auth: s.siwc_bypass_bearer_token,
          origin: p.origin,
          project: p.project,
          meeting,
        }) + "\n";
      for (let i = 0; i < msg.length;) {
        let end = Math.min(i + 20000, msg.length);
        if (/[\uD800-\uDBFF]/.test(msg[end - 1])) end--;
        r = await tools.write_stdin({
          session_id: r.session_id,
          chars: msg.slice(i, end),
          yield_time_ms: 250,
        });
        i = end;
      }
      while (r.session_id)
        r = await tools.write_stdin({
          session_id: r.session_id,
          chars: "",
          yield_time_ms: 30000,
        });
      const result = r.output.trim();
      requireOk(
        r.exit_code === 0 &&
          /^(scheduled|waiting|published|review|late|uncertain|stopped|disabled|restore_required)$/.test(
            result,
          ),
      );
      return result;
    }
    const status = await send();
    if (status !== "waiting") return status;
    requireOk(
      Array.isArray(p.keywords) &&
        p.keywords.length > 0 &&
        p.keywords.every((k) => fold(k).length >= 4),
    );
    if (Date.now() < p.end) return "waiting";
    const withinWindow = () =>
      requireOk(Date.now() >= p.end && Date.now() < p.end + 86400000);
    const hits = new Map();
    let cursor;
    for (let i = 0; i < 32; i++) {
      withinWindow();
      const batch = await safe(
        await tools.mcp__codex_apps__granola_search_meetings(
          cursor
            ? { cursor }
            : {
                captured_by_me_only: true,
                keywords: p.keywords,
                from_date: new Date(p.start).toISOString(),
                to_date: new Date(p.end).toISOString(),
                max_participants: 1,
                limit: 10,
              },
        ),
      );
      requireOk(batch.completion_status !== "incomplete");
      for (const hit of batch.meetings ?? batch.results) {
        const source = hit.meeting_id ?? hit.id;
        const when = Date.parse(
          hit.start_time ?? hit.calendar_start ?? hit.created_at ?? hit.date,
        );
        if (
          ![p.module, ...(p.aliases ?? [])].some(
            (label) =>
              fold(label).length >= 4 && fold(hit.title).includes(fold(label)),
          )
        )
          continue;
        requireOk(Number.isFinite(when) && typeof source === "string");
        if (
          when < p.start ||
          when > p.end ||
          when > Date.now() ||
          source.startsWith("evt_")
        )
          continue;
        requireOk(
          hit.captured_by_me !== false &&
            !hit.duplicate_recordings?.other_ids?.length,
        );
        hits.set(source, { when, source, title: hit.title });
      }
      cursor = batch.next_cursor;
      if (!cursor) break;
    }
    requireOk(!cursor);
    if (!hits.size) return "waiting";
    if (hits.size !== 1) return "ambiguous";
    const [meeting] = hits.values();
    async function retrieve() {
      let offset = 0,
        version;
      const pages = [];
      for (let i = 0; i < 64; i++) {
        withinWindow();
        const data = await safe(
          await tools.mcp__codex_apps__granola_get_meeting_transcript({
            meeting_id: meeting.source,
            offset,
            max_chars: 40000,
            include_timestamps: false,
            ...(version ? { transcript_version: version } : {}),
          }),
        );
        const page = data.meetings?.[0] ?? data;
        if (
          page.transcript === null &&
          ["not_happened_yet", "transcript_pending", "no_transcript"].includes(
            page.transcript_unavailable,
          )
        )
          return null;
        requireOk(
          (page.meeting_id ?? page.id ?? meeting.source) === meeting.source &&
            typeof page.transcript === "string" &&
            page.transcript &&
            typeof page.truncated === "boolean" &&
            (page.offset ?? offset) === offset &&
            (page.starts_mid_utterance ?? false) ===
              (pages.at(-1)?.mid ?? false),
        );
        if (!i) version = page.transcript_version;
        requireOk(page.transcript_version === version);
        pages.push({
          text: page.transcript,
          index: offset,
          next: page.next_offset ?? null,
          version: version ?? null,
          source: meeting.source,
          total: page.total_chars,
          truncated: page.truncated,
          mid: page.ends_mid_utterance ?? false,
        });
        if (!page.truncated) {
          requireOk(!page.ends_mid_utterance);
          return pages;
        }
        requireOk(
          Number.isSafeInteger(page.next_offset) && page.next_offset > offset,
        );
        offset = page.next_offset;
      }
      throw Error("incomplete");
    }
    const pages = await retrieve();
    if (!pages) return "waiting";
    if (!pages[0].version)
      requireOk(JSON.stringify(pages) === JSON.stringify(await retrieve()));
    withinWindow();
    return await send({ ...meeting, pages, kind: "granola.verbatim" });
  } catch {
    return "interrupted";
  }
}
