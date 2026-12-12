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
// Granola can return XML fragments rather than structuredContent. Only the
// envelope is interpreted. Unknown formats must never become raw transcripts.
function unpackGranola(xml, kind) {
  const check = (ok) => {
    if (!ok) throw Error("unsupported envelope");
  };
  check(xml.length < 600000 && !/<!DOCTYPE|<!ENTITY/i.test(xml));
  const entities = { lt: "<", gt: ">", amp: "&", apos: "'", quot: '"' };
  const decode = (s) =>
    s.replace(/&(lt|gt|amp|apos|quot|#\d+|#x[\da-fA-F]+);/g, (_, k) =>
      k.startsWith("#")
        ? String.fromCodePoint(
            k[1] === "x" ? parseInt(k.slice(2), 16) : Number(k.slice(1)),
          )
        : entities[k],
    );
  function fields(head) {
    const values = Object.create(null);
    for (const [, key, , value] of head.matchAll(
      /([\w-]+)\s*=\s*(["'])(.*?)\2/gs,
    )) {
      check(!Object.hasOwn(values, key));
      values[key] = decode(value);
    }
    return values;
  }
  function field(text, name) {
    const found = text.match(
      new RegExp("<" + name + ">([^<]*)</" + name + ">"),
    );
    return found ? decode(found[1]) : undefined;
  }
  if (kind === "search") {
    const meta = xml.match(/<pagination\b([^>]*)>/);
    const data = xml.match(/<meetings_data\b[^>]*>([\s\S]*?)<\/meetings_data>/);
    check(meta && data);
    const p = fields(meta[1]);
    const next_cursor = p.next_cursor ?? field(xml, "next_cursor");
    check(p.has_more === "false" || (p.has_more === "true" && next_cursor));
    const meetings = [];
    for (const [, attrs, body] of data[1].matchAll(
      /<meeting\b([^>]*?)(?:\/>|>([\s\S]*?)<\/meeting>)/g,
    )) {
      const a = fields(attrs);
      for (const name of [
        "id",
        "meeting_id",
        "title",
        "start_time",
        "calendar_start",
        "created_at",
        "date",
        "captured_by_me",
      ])
        a[name] ??= field(body ?? "", name);
      check(
        a.title &&
          (a.meeting_id || a.id) &&
          !/<duplicate_recordings\b/.test(body ?? ""),
      );
      meetings.push({ ...a, captured_by_me: a.captured_by_me !== "false" });
    }
    check(meetings.length || p.total_count === "0" || next_cursor);
    return { meetings, next_cursor, completion_status: p.completion_status };
  }
  check(kind === "verbatim");
  const parts = [
    ...xml.matchAll(/<transcript\b([^>]*)>([\s\S]*?)<\/transcript>/g),
  ];
  const outer = xml.replace(/<transcript\b[^>]*>[\s\S]*?<\/transcript>/g, "");
  const a = fields(parts[0]?.[1] ?? "");
  for (const [, attrs] of outer.matchAll(
    /<(?:pagination|transcript_metadata|meeting_transcript|transcript_data|meeting)\b([^>]*)>/g,
  )) {
    const values = fields(attrs);
    for (const k of Object.keys(values)) {
      if (
        [
          "meeting_id",
          "total_chars",
          "offset",
          "next_offset",
          "truncated",
          "transcript_version",
        ].includes(k)
      )
        check(a[k] === undefined || a[k] === values[k]);
      a[k] ??= values[k];
    }
  }
  for (const k of [
    "meeting_id",
    "transcript_unavailable",
    "total_chars",
    "truncated",
    "offset",
    "next_offset",
    "transcript_version",
    "starts_mid_utterance",
    "ends_mid_utterance",
  ])
    a[k] ??= field(outer, k);
  if (!parts.length && a.transcript_unavailable)
    return { ...a, transcript: null };
  check(
    parts.length === 1 &&
      /^(true|false)$/.test(a.truncated) &&
      /^\d+$/.test(a.total_chars),
  );
  let raw = parts[0][2];
  if (raw.startsWith("<![CDATA[") && raw.endsWith("]]>"))
    raw = raw.slice(9, -3);
  else {
    check(!/<\/?\w+[\s>]/.test(raw));
    raw = decode(raw);
  }
  for (const k of ["total_chars", "offset", "next_offset"]) {
    if (a[k] === "null" || a[k] === "") delete a[k];
    if (a[k] !== undefined) {
      check(/^\d+$/.test(a[k]));
      a[k] = Number(a[k]);
    }
  }
  for (const k of ["truncated", "starts_mid_utterance", "ends_mid_utterance"])
    if (a[k] !== undefined) {
      check(/^(true|false)$/.test(a[k]));
      a[k] = a[k] === "true";
    }
  if (a.truncated) check(a.next_offset !== undefined);
  // Do not strip whitespace unless both wrapper newlines are outside the declared length.
  const length = (a.next_offset ?? a.total_chars) - (a.offset ?? 0);
  const matches = (s) =>
    [
      s.length,
      Array.from(s).length,
      encodeURIComponent(s).replace(/%../g, "x").length,
    ].includes(length);
  if (
    !matches(raw) &&
    raw.startsWith("\n") &&
    raw.endsWith("\n") &&
    matches(raw.slice(1, -1))
  )
    raw = raw.slice(1, -1);
  return { ...a, transcript: raw };
}
async function iteration(tools) {
  const requireOk = (ok) => {
    if (!ok) throw Error("refused");
  };
  const safe = async (result, kind) => {
    if (
      result.structuredContent?.content &&
      "isError" in result.structuredContent
    )
      result = result.structuredContent;
    requireOk(!result.isError);
    if (
      result.structuredContent &&
      Object.keys(result.structuredContent).length
    )
      return result.structuredContent;
    requireOk(result.content.length === 1 && result.content[0].type === "text");
    const raw = result.content[0].text;
    if (kind && raw.trimStart().startsWith("<"))
      return unpackGranola(raw, kind);
    return JSON.parse(raw);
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
        "search",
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
          "verbatim",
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
