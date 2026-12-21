/* The page part of "markers to YouTube chapters". The work is in chapters.js. Nothing is uploaded. */
(() => {
  const Ch = window.CutlineChapters, C = window.CutlineTools;
  const root = document.getElementById("mc-tool");
  if (!Ch || !C || !root) return;
  const $ = (s) => root.querySelector(s);
  const file = $("#mc-file"), paste = $("#mc-paste"), start = $("#mc-start"), ntsc = $("#mc-ntsc"), out = $("#mc-out"), say = $("#mc-status"), btn = $("#mc-copy"), card = $("#mc-result");
  let parsed = null;
  function draw() {
    out.value = ""; card.hidden = true;
    if (!parsed) return;
    if (parsed.error) { say.textContent = parsed.error; return; }
    const r = Ch.build(parsed.markers, { start: start.value, ntsc: ntsc.value === "ntsc" });
    if (r.error) { say.textContent = r.error; return; }
    card.hidden = false;
    out.value = r.text;
    out.rows = Math.min(20, Math.max(4, r.lines.length + 1));
    const notes = r.warnings.slice();
    if (r.added) notes.push('Added "00:00 Start", because YouTube needs the first chapter at 00:00. Rename it if you like.');
    if (r.moved) notes.push(`Moved ${r.moved.title || "the first marker"} from ${r.moved.at} to 00:00, because YouTube needs the first chapter at 00:00.`);
    r.left.forEach((l) => notes.push(`Left out ${l.at ? l.at + " " : ""}${l.title || "(no name)"}: ${l.why}.`));
    if (parsed.skipped) notes.push(`${parsed.skipped} row(s) had no readable time and were skipped.`);
    say.textContent = `${r.lines.length} chapter line(s). ${notes.join(" ")}`;
  }
  const take = (text) => { parsed = Ch.parse(text); say.textContent = ""; draw(); };
  $("#mc-pick").addEventListener("click", () => file.click());
  file.addEventListener("change", () => {
    const f = file.files[0]; if (!f) return;
    f.arrayBuffer().then((b) => { take(Ch.decode(b)); file.value = ""; }, () => { say.textContent = "That file couldn't be read."; });
  });
  $("#mc-paste-go").addEventListener("click", () => take(paste.value));
  start.addEventListener("input", draw);
  ntsc.addEventListener("change", draw);
  btn.addEventListener("click", () => C.copy(out.value, btn, "Copy chapters"));
})();
