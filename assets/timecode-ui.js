/* The page part of the timecode calculator. Plain JS. The maths is in timecode.js. */
(() => {
  const T = window.CutlineTC;
  const root = document.getElementById("tc-tool");
  if (!T || !root) return;
  const $ = (s) => root.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => (n < 0 ? "-" : "") + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const rateEl = $("#tc-rate"), fromEl = $("#tc-from"), toEl = $("#tc-to");
  [rateEl, fromEl, toEl].forEach((sel) => { sel.innerHTML = T.RATES.map((r) => `<option value="${r.id}">${esc(r.label)}</option>`).join(""); });
  rateEl.value = "25"; fromEl.value = "24"; toEl.value = "25";

  /* ---------------------------------------------------------------- add and subtract */
  const rowsEl = $("#tc-rows"), sumOut = $("#tc-sum-out"), copyBtn = $("#tc-copy");
  let count = 0, copyText = "";

  function addRow(focus) {
    const n = ++count;
    const row = document.createElement("div");
    row.className = "tc-row";
    row.innerHTML = `<label class="vh" for="tc-op-${n}">Add or take away, row <span class="tc-n"></span></label>
      <select id="tc-op-${n}" class="tc-op"><option value="1">+</option><option value="-1">&minus;</option></select>
      <label class="vh" for="tc-in-${n}">Timecode or duration, row <span class="tc-n"></span></label>
      <input id="tc-in-${n}" class="tc-in" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="00:00:00:00" aria-describedby="tc-er-${n}">
      <button type="button" class="tool-btn quiet tc-rm" aria-label="Remove row">Remove</button>
      <p class="tc-err" id="tc-er-${n}" hidden></p>`;
    rowsEl.appendChild(row);
    renumber();
    if (focus) row.querySelector(".tc-in").focus();
    return row;
  }
  function renumber() {
    [...rowsEl.children].forEach((row, i) => {
      row.querySelectorAll(".tc-n").forEach((e) => { e.textContent = i + 1; });
      row.querySelector(".tc-rm").setAttribute("aria-label", "Remove row " + (i + 1));
      row.querySelector(".tc-rm").hidden = rowsEl.children.length <= 1;
    });
  }

  function card(title, tc, frames, real, note) {
    return `<dl class="tc-res"><div class="tc-res-main"><dt>${esc(title)}</dt><dd class="tc-big">${esc(tc)}</dd></div>
      <div><dt>Total frames</dt><dd>${num(frames)}</dd></div><div><dt>Real time (hours:minutes:seconds)</dt><dd>${esc(real)}</dd></div></dl>${note ? `<p class="tc-note">${esc(note)}</p>` : ""}`;
  }

  function calcSum() {
    const rate = T.getRate(rateEl.value);
    const rows = [...rowsEl.children];
    const data = rows.map((r) => ({ sign: +r.querySelector(".tc-op").value, text: r.querySelector(".tc-in").value }));
    const res = T.sum(data, rate);
    rows.forEach((r) => { const e = r.querySelector(".tc-err"), inp = r.querySelector(".tc-in"); e.hidden = true; e.textContent = ""; inp.removeAttribute("aria-invalid"); r.classList.remove("bad"); });
    copyText = "";
    if (!res.ok) {
      res.errors.forEach((er) => { const r = rows[er.index], e = r.querySelector(".tc-err"); e.textContent = er.message; e.hidden = false; r.querySelector(".tc-in").setAttribute("aria-invalid", "true"); r.classList.add("bad"); });
      const first = res.errors[0].index + 1;
      sumOut.innerHTML = `<p class="tc-wait">No total yet. Row ${first} needs fixing${res.errors.length > 1 ? " (and others after it)" : ""}.</p>`;
    } else if (!res.used) {
      sumOut.innerHTML = `<p class="tc-wait">Type a timecode to see the total.</p>`;
    } else {
      copyText = T.format(res.frames, rate);
      const day = Math.abs(res.frames) >= T.partsToFrames(rate, 24, 0, 0, 0).frames;
      const note = [res.frames < 0 ? "The total is negative: the subtractions come to more than the additions." : "",
        day ? "This is past 24 hours. Timecode itself starts again at zero there, so read it as a length of time." : ""].filter(Boolean).join(" ");
      sumOut.innerHTML = card("Total", copyText, res.frames, T.formatReal(res.frames, rate), note);
    }
    copyBtn.disabled = !copyText;
  }

  rowsEl.addEventListener("input", calcSum);
  rowsEl.addEventListener("change", calcSum);
  rowsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".tc-rm"); if (!b) return;
    const row = b.closest(".tc-row"), i = [...rowsEl.children].indexOf(row);
    row.remove(); renumber(); calcSum();
    const next = rowsEl.children[Math.min(i, rowsEl.children.length - 1)]; if (next) next.querySelector(".tc-in").focus();
  });
  rowsEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.target.classList.contains("tc-in")) return;
    e.preventDefault();
    const row = e.target.closest(".tc-row");
    (row.nextElementSibling || addRow(false)).querySelector(".tc-in").focus();
  });
  $("#tc-add").addEventListener("click", () => addRow(true));
  $("#tc-clear").addEventListener("click", () => { rowsEl.replaceChildren(); count = 0; addRow(false); addRow(false); calcSum(); rowsEl.querySelector(".tc-in").focus(); });
  rateEl.addEventListener("change", calcSum);

  async function copyOut(text, btn, label) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;left:-9999px";
      document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch (e2) {} ta.remove();
    }
    btn.textContent = ok ? "Copied" : "Copy failed. Select it by hand.";
    setTimeout(() => { btn.textContent = label; }, 1600);
  }
  copyBtn.addEventListener("click", () => { if (copyText) copyOut(copyText, copyBtn, "Copy timecode"); });

  /* ---------------------------------------------------------------- convert */
  const cin = $("#tc-cin"), cerr = $("#tc-cerr"), cout = $("#tc-conv");
  cin.setAttribute("aria-describedby", "tc-cerr");
  let convCopy = {}, shown = "";
  // Redraw only when something changed: a redraw as the box loses focus would swallow the click on Copy.
  function show(html) { if (html !== shown) { shown = html; cout.innerHTML = html; } }
  const dayNote = (frames, rate) => Math.abs(frames) >= T.partsToFrames(rate, 24, 0, 0, 0).frames ? "This is past 24 hours. Timecode itself starts again at zero there, so read it as a length of time." : "";
  function calcConv() {
    const from = T.getRate(fromEl.value), to = T.getRate(toEl.value);
    cerr.hidden = true; cin.removeAttribute("aria-invalid"); convCopy = {};
    if (!cin.value.trim()) { show(`<p class="tc-wait">Type a timecode to convert it.</p>`); return; }
    const p = T.parse(cin.value, from);
    if (p.error) { cerr.textContent = p.error; cerr.hidden = false; cin.setAttribute("aria-invalid", "true"); show(`<p class="tc-wait">No result yet. The timecode needs fixing.</p>`); return; }
    const a = T.convertSameFrames(p.frames, from, to), b = T.convertSameTime(p.frames, from, to);
    convCopy = { a: a.timecode, b: b.timecode };
    const off = Math.abs(b.offMillis);
    const same = from.id === to.id;
    const speed = from.num * to.den === to.num * from.den
      ? "Both rates run at the same speed, so the real time stays the same" + (same ? "." : " and only the numbering changes.")
      : "The picture plays faster or slower, so the real time changes.";
    show(`${same ? `<p class="tc-note">Both rates are the same, so both answers match.</p>` : ""}
      <div class="tc-two"><div class="tc-way"><h3>Same frame count</h3><p>Keeps every frame and reads them at ${esc(to.label)}. ${speed}</p>${card("Result", a.timecode, a.frames, a.real, dayNote(a.frames, to))}<button type="button" class="tool-btn main" data-which="a">Copy timecode</button></div>
      <div class="tc-way"><h3>Same real time</h3><p>Keeps the length in seconds. The frame count changes and is rounded to the nearest frame${off ? ", so the real time is " + off + " ms " + (b.offMillis > 0 ? "longer" : "shorter") : ""}.</p>${card("Result", b.timecode, b.frames, b.real, dayNote(b.frames, to))}<button type="button" class="tool-btn main" data-which="b">Copy timecode</button></div></div>`);
  }
  cout.addEventListener("click", (e) => { const b = e.target.closest("[data-which]"); if (b && convCopy[b.dataset.which]) copyOut(convCopy[b.dataset.which], b, "Copy timecode"); });
  [cin, fromEl, toEl].forEach((el) => { el.addEventListener("input", calcConv); el.addEventListener("change", calcConv); });

  addRow(false); addRow(false); calcSum(); calcConv();
})();
