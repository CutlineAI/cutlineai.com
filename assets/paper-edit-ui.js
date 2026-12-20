/* The page part of the paper edit template. Plain JS. The maths and file formats are in paper-edit.js. */
(() => {
  const T = window.CutlineTC, P = window.CutlinePE, C = window.CutlineTools;
  const root = document.getElementById("pe-tool");
  if (!T || !P || !C || !root) return;
  const $ = (s) => root.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "cutline.paperEdit.v1";

  const rateEl = $("#pe-rate"), rowsEl = $("#pe-rows"), sumEl = $("#pe-sum"), statusEl = $("#pe-status");
  rateEl.innerHTML = T.RATES.map((r) => `<option value="${r.id}">${esc(r.label)}</option>`).join("");
  rateEl.value = "25";
  let count = 0, canStore = true;

  function say(msg) { statusEl.textContent = msg; }

  function addRow(data, focus) {
    const n = ++count;
    const d = Object.assign({ tin: "", tout: "", speaker: "", line: "", note: "", mark: "keep" }, data || {});
    const li = document.createElement("li");
    li.className = "pe-row";
    li.innerHTML = `<div class="pe-head"><span class="pe-grip" draggable="true" title="Drag to move this row" aria-hidden="true">&#8942;&#8942;</span><span class="pe-num">Row <b></b></span><span class="pe-dur" aria-live="polite"></span></div>
      <div class="pe-fields">
        <div><label for="pe-in-${n}">In</label><input id="pe-in-${n}" data-f="tin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="00:00:00:00"></div>
        <div><label for="pe-out-${n}">Out</label><input id="pe-out-${n}" data-f="tout" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="00:00:00:00"></div>
        <div><label for="pe-sp-${n}">Speaker</label><input id="pe-sp-${n}" data-f="speaker" type="text" autocomplete="off"></div>
        <div><label for="pe-mk-${n}">Mark</label><select id="pe-mk-${n}" data-f="mark"><option value="keep">Keep</option><option value="maybe">Maybe</option><option value="cut">Cut</option></select></div>
      </div>
      <div class="pe-wide"><label for="pe-ln-${n}">Line or summary</label><textarea id="pe-ln-${n}" data-f="line" rows="2"></textarea></div>
      <div class="pe-wide"><label for="pe-nt-${n}">Note</label><input id="pe-nt-${n}" data-f="note" type="text" autocomplete="off"></div>
      <p class="tc-err pe-err" hidden></p>
      <div class="pe-tools"><button type="button" class="tool-btn" data-act="up">Move up</button><button type="button" class="tool-btn" data-act="down">Move down</button><button type="button" class="tool-btn quiet" data-act="rm">Remove</button></div>`;
    li.querySelectorAll("[data-f]").forEach((el) => { el.value = d[el.dataset.f]; });
    rowsEl.appendChild(li);
    refresh();
    if (focus) li.querySelector("[data-f=tin]").focus();
    return li;
  }

  function read() {
    return [...rowsEl.children].map((li) => {
      const r = {};
      li.querySelectorAll("[data-f]").forEach((el) => { r[el.dataset.f] = el.value; });
      return r;
    });
  }

  function save() {
    if (!canStore) return;
    try { localStorage.setItem(KEY, JSON.stringify({ rate: rateEl.value, rows: read() })); }
    catch (e) { canStore = false; say("This browser won't keep your rows between visits. Export them before you leave."); }
  }

  function refresh() {
    const rate = T.getRate(rateEl.value), rows = read(), lis = [...rowsEl.children];
    lis.forEach((li, i) => {
      const r = rows[i], f = P.rowFrames(r, rate), err = li.querySelector(".pe-err"), dur = li.querySelector(".pe-dur");
      li.querySelector(".pe-num b").textContent = i + 1;
      li.dataset.mark = P.cleanMark(r.mark);
      const bad = !!f.error;
      err.hidden = !bad; err.textContent = bad ? f.error : "";
      li.querySelectorAll("[data-f=tin],[data-f=tout]").forEach((el) => { if (bad) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); });
      dur.textContent = f.frames ? "Length " + T.format(f.frames, rate) : "";
      li.querySelector("[data-act=up]").disabled = i === 0;
      li.querySelector("[data-act=down]").disabled = i === lis.length - 1;
      li.querySelector("[data-act=rm]").hidden = lis.length <= 1;
    });
    const t = P.totals(rows, rate);
    const used = t.keep + t.maybe + t.cut;
    let html;
    if (!used) html = `<p class="tc-wait">Add a row and mark it keep to see the running total.</p>`;
    else {
      html = `<dl class="tc-res"><div class="tc-res-main"><dt>Keep total</dt><dd class="tc-big">${esc(T.format(t.frames, rate))}</dd></div>
        <div><dt>Total frames</dt><dd>${t.frames.toLocaleString("en-GB")}</dd></div><div><dt>Real time (hours:minutes:seconds)</dt><dd>${esc(T.formatReal(t.frames, rate))}</dd></div>
        <div><dt>Rows</dt><dd>${t.keep} keep, ${t.maybe} maybe, ${t.cut} cut</dd></div></dl>`;
      if (t.skipped.length) html += `<p class="tc-note">${t.skipped.length === 1 ? "Row " : "Rows "}${t.skipped.map((i) => i + 1).join(", ")} ${t.skipped.length === 1 ? "is" : "are"} marked keep but ${t.skipped.length === 1 ? "has" : "have"} no usable in and out, so ${t.skipped.length === 1 ? "it isn't" : "they aren't"} in the total.</p>`;
    }
    sumEl.innerHTML = html;
  }

  function changed() { refresh(); save(); }

  rowsEl.addEventListener("input", changed);
  rowsEl.addEventListener("change", changed);
  rowsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const li = b.closest(".pe-row"), act = b.dataset.act;
    if (act === "up" && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
    else if (act === "down" && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
    else if (act === "rm") { const nb = li.nextElementSibling || li.previousElementSibling; li.remove(); changed(); if (nb) nb.querySelector("[data-f=tin]").focus(); return; }
    changed();
    const again = li.querySelector(`[data-act=${act}]`);
    (again && !again.disabled ? again : li.querySelector(`[data-act=${act === "up" ? "down" : "up"}]`)).focus();
  });

  /* Drag to reorder. The grip is the only part that drags, so text in the fields can still be selected. */
  let dragged = null;
  rowsEl.addEventListener("dragstart", (e) => {
    const g = e.target.closest && e.target.closest(".pe-grip"); if (!g) return;
    dragged = g.closest(".pe-row");
    e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", "row");
    e.dataTransfer.setDragImage(dragged, 20, 20);
    setTimeout(() => dragged && dragged.classList.add("dragging"), 0);
  });
  rowsEl.addEventListener("dragover", (e) => {
    if (!dragged) return;
    e.preventDefault();
    const over = e.target.closest(".pe-row"); if (!over || over === dragged) return;
    const r = over.getBoundingClientRect();
    rowsEl.insertBefore(dragged, e.clientY > r.top + r.height / 2 ? over.nextSibling : over);
  });
  rowsEl.addEventListener("drop", (e) => { if (dragged) e.preventDefault(); });
  rowsEl.addEventListener("dragend", () => { if (dragged) { dragged.classList.remove("dragging"); dragged = null; changed(); } });

  $("#pe-add").addEventListener("click", () => { addRow({}, true); save(); });
  rateEl.addEventListener("change", changed);

  let clearTimer = 0;
  const clearBtn = $("#pe-clear");
  clearBtn.addEventListener("click", () => {
    if (!clearTimer) {
      clearBtn.textContent = "Click again to clear every row";
      clearTimer = setTimeout(() => { clearTimer = 0; clearBtn.textContent = "Clear"; }, 4000);
      return;
    }
    clearTimeout(clearTimer); clearTimer = 0; clearBtn.textContent = "Clear";
    rowsEl.replaceChildren(); count = 0; addRow({}, false); addRow({}, false);
    changed(); say("Cleared."); rowsEl.querySelector("[data-f=tin]").focus();
  });

  /* Export and import */
  const rate = () => T.getRate(rateEl.value);
  const csv = () => P.toCSV(read());
  const txt = () => P.toText(read(), rate());
  const hasRows = () => read().some((r) => !P.isBlank(r));
  function guard(fn) { return () => { if (!hasRows()) { say("There is nothing to export yet."); return; } fn(); }; }
  $("#pe-copy-csv").addEventListener("click", guard(() => C.copy(csv(), $("#pe-copy-csv"), "Copy CSV")));
  $("#pe-copy-txt").addEventListener("click", guard(() => C.copy(txt(), $("#pe-copy-txt"), "Copy text")));
  $("#pe-dl-csv").addEventListener("click", guard(() => { C.download("paper-edit.csv", csv(), "text/csv"); say("Saved paper-edit.csv."); }));
  $("#pe-dl-txt").addEventListener("click", guard(() => { C.download("paper-edit.txt", txt(), "text/plain"); say("Saved paper-edit.txt."); }));

  function importText(text) {
    const rows = P.parseCSV(text).filter((r) => !P.isBlank(r));
    if (!rows.length) { say("No rows found. Check that the CSV has the columns In, Out, Speaker, Line, Note and Mark."); return false; }
    // Replace the empty starter rows, then add the new ones after whatever is already there.
    [...rowsEl.children].forEach((li) => { const r = {}; li.querySelectorAll("[data-f]").forEach((el) => { r[el.dataset.f] = el.value; }); if (P.isBlank(r)) li.remove(); });
    rows.forEach((r) => addRow(r, false));
    changed(); say(`Added ${rows.length} ${rows.length === 1 ? "row" : "rows"}.`);
    return true;
  }
  const fileEl = $("#pe-file");
  $("#pe-import").addEventListener("click", () => fileEl.click());
  fileEl.addEventListener("change", () => {
    const f = fileEl.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { importText(String(rd.result)); fileEl.value = ""; };
    rd.onerror = () => say("That file couldn't be read.");
    rd.readAsText(f);
  });
  $("#pe-paste-go").addEventListener("click", () => { const ta = $("#pe-paste"); if (importText(ta.value)) ta.value = ""; });

  /* Start up: saved rows if there are any, otherwise two empty ones. */
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { canStore = false; }
  if (saved && Array.isArray(saved.rows) && saved.rows.length) {
    if (saved.rate && T.RATES.some((r) => r.id === saved.rate)) rateEl.value = saved.rate;
    saved.rows.forEach((r) => addRow(r, false));
  } else { addRow({}, false); addRow({}, false); }
  refresh();
})();
