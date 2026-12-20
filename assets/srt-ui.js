/* The page part of the SRT checker. Plain JS. The checking and fixing are in srt.js. Nothing is uploaded. */
(() => {
  const S = window.CutlineSRT, C = window.CutlineTools;
  const root = document.getElementById("srt-tool");
  if (!S || !C || !root) return;
  const $ = (s) => root.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const out = $("#srt-results"), drop = $("#srt-drop"), picker = $("#srt-file");
  const ENC = { utf8: "UTF-8", "utf8-bom": "UTF-8 with a byte-order mark", utf16le: "UTF-16 (little-endian)", utf16be: "UTF-16 (big-endian)", "utf16-no-bom": "UTF-16 with no byte-order mark", "not-utf8": "Not UTF-8 (read as Windows-1252)" };
  const MAX_LIST = 30;
  let n = 0;

  function where(f) {
    const p = [];
    if (f.line != null) p.push("Line " + f.line);
    if (f.cue != null) p.push("cue " + f.cue);
    return p.length ? p.join(", ") : "Whole file";
  }

  function groupHtml(g) {
    const items = g.items.slice(0, MAX_LIST).map((f) => `<li><span class="srt-at">${esc(where(f))}</span>${f.detail ? ` <span class="srt-detail">${esc(f.detail)}</span>` : ""}</li>`).join("");
    const more = g.items.length > MAX_LIST ? `<li class="srt-more">and ${g.items.length - MAX_LIST} more</li>` : "";
    const count = g.items.length > 1 ? ` <span class="srt-count">${g.items.length} places</span>` : "";
    return `<div class="srt-g" data-sev="${g.sev}"><h4>${esc(g.title)}${count}</h4><p>${esc(g.why)}</p><ul>${items}${more}</ul></div>`;
  }

  function reportHtml(res) {
    const groups = S.groups(res.findings);
    let html = "", last = "";
    groups.forEach((g) => {
      if (g.sev !== last) { last = g.sev; html += `<h3 class="srt-sev" data-sev="${g.sev}">${esc(S.SEV_LABEL[g.sev])}</h3>`; }
      html += groupHtml(g);
    });
    return html;
  }

  function summary(res) {
    const cues = res.cueCount + (res.cueCount === 1 ? " cue" : " cues");
    const enc = ENC[res.enc] || res.enc;
    const real = res.findings.filter((f) => f.sev !== "note");
    if (!real.length) return `<p class="srt-ok"><b>No problems found.</b> ${cues}. Encoding: ${esc(enc)}.</p>`;
    const g = S.groups(real);
    return `<p class="srt-bad"><b>${real.length} ${real.length === 1 ? "problem" : "problems"} found</b> (${g.length} ${g.length === 1 ? "kind" : "kinds"}). ${cues}. Encoding: ${esc(enc)}.</p>`;
  }

  function show(name, bytesOrText, anchor) {
    const id = ++n;
    const res = typeof bytesOrText === "string" ? Object.assign(S.check(bytesOrText, { enc: "utf8" }), { text: bytesOrText }) : S.checkBytes(bytesOrText);
    const card = document.createElement("section");
    card.className = "tool-card srt-res";
    card.setAttribute("aria-labelledby", "srt-r-" + id);
    const fixable = S.canFix(res);
    card.innerHTML = `<h2 id="srt-r-${id}">${esc(name)}</h2>${summary(res)}${reportHtml(res)}` +
      (fixable ? `<div class="srt-fix"><p class="tool-help">The fix changes only the mechanical things above that it can, and never a time. It makes a new file. Your original is not touched.</p><div class="tool-actions"><button type="button" class="tool-btn main" data-act="fix">Fix what can be fixed</button></div></div>` :
        (res.findings.some((f) => f.sev !== "note") ? `<p class="tool-help">Nothing here can be fixed safely by this tool. These need a decision from you.</p>` : ""));
    out.insertBefore(card, anchor || null);
    const btn = card.querySelector("[data-act=fix]");
    if (btn) btn.addEventListener("click", () => {
      const fx = S.fix(res), again = S.checkBytes(fx.bytes), fname = S.fixedName(name);
      const changes = fx.changes.map((c) => `<li>${esc(c.text)}${c.count > 1 ? ` <span class="srt-count">${c.count} places</span>` : ""}</li>`).join("");
      const left = fx.left.length ? `<h3 class="srt-sev">Left for you to decide</h3>` + fx.left.map(groupHtml).join("") : "";
      const same = again.findings.filter((f) => f.sev !== "note").length;
      const box = card.querySelector(".srt-fix");
      box.innerHTML = `<h3>What was changed</h3><ul class="srt-changes">${changes}</ul>${left}` +
        `<p class="${same ? "srt-bad" : "srt-ok"}"><b>${same ? "The fixed file still has " + same + (same === 1 ? " problem" : " problems") + ", listed above." : "The fixed file checks clean."}</b> ${again.cueCount} ${again.cueCount === 1 ? "cue" : "cues"}, UTF-8, ${fx.text.indexOf("\r\n") >= 0 ? "Windows" : "standard"} line ends.</p>` +
        `<div class="tool-actions"><button type="button" class="tool-btn main" data-act="dl">Download ${esc(fname)}</button></div>`;
      box.querySelector("[data-act=dl]").addEventListener("click", () => C.download(fname, fx.bytes, "application/x-subrip"));
    });
    card.scrollIntoView && card.scrollIntoView({ block: "nearest" });
  }

  async function readFiles(files) {
    const anchor = out.firstChild; // new files go above the old results, in the order they were dropped
    for (const f of Array.from(files)) {
      try { show(f.name, new Uint8Array(await f.arrayBuffer()), anchor); }
      catch (e) { show(f.name, "", anchor); }
    }
  }

  $("#srt-pick").addEventListener("click", () => picker.click());
  picker.addEventListener("change", () => { readFiles(picker.files).then(() => { picker.value = ""; }); });
  ["dragenter", "dragover"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", (e) => { if (e.dataTransfer && e.dataTransfer.files.length) readFiles(e.dataTransfer.files); });
  $("#srt-check-paste").addEventListener("click", () => {
    const t = $("#srt-paste").value;
    show("Pasted text", t, out.firstChild);
  });
})();
