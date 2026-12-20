/* The page part of the project folder template. Plain JS. The layouts, names and zip are in project-folder.js. Nothing is uploaded. */
(() => {
  const F = window.CutlineFolders, C = window.CutlineTools;
  const root = document.getElementById("pf-tool");
  if (!F || !C || !root) return;
  const $ = (s) => root.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const layoutEl = $("#pf-layout"), rowsEl = $("#pf-rows"), nameEl = $("#pf-name"), treeEl = $("#pf-tree"), statusEl = $("#pf-status");
  layoutEl.innerHTML = F.LAYOUTS.map((l) => `<option value="${l.id}">${esc(l.label)}</option>`).join("");
  let rows = F.layout("general");

  function note() { const l = F.LAYOUTS.filter((x) => x.id === layoutEl.value)[0]; $("#pf-note").textContent = l ? l.note : ""; }

  function tree() {
    const p = F.toPaths(rows, nameEl.value);
    treeEl.textContent = p.map((x) => "  ".repeat(x.level + 1) + x.name + "/").join("\n");
    return p;
  }

  function render(focusIdx, focusAct) {
    rowsEl.innerHTML = "";
    rows.forEach((row, i) => {
      const li = document.createElement("li");
      li.className = "pf-row"; li.style.setProperty("--lvl", row.level); li.dataset.i = i;
      const label = row.name || "folder";
      li.innerHTML = `<label class="vh" for="pf-n-${i}">Folder name, row ${i + 1}</label><input id="pf-n-${i}" type="text" data-act="name" autocomplete="off" spellcheck="false" maxlength="120">` +
        `<div class="pf-btns">` +
        `<button type="button" class="tool-btn" data-act="up" aria-label="Move ${esc(label)} up">Up</button>` +
        `<button type="button" class="tool-btn" data-act="down" aria-label="Move ${esc(label)} down">Down</button>` +
        `<button type="button" class="tool-btn" data-act="out" aria-label="Move ${esc(label)} out one level">Out</button>` +
        `<button type="button" class="tool-btn" data-act="in" aria-label="Put ${esc(label)} inside the folder above">In</button>` +
        `<button type="button" class="tool-btn" data-act="add" aria-label="Add a folder inside ${esc(label)}">Add inside</button>` +
        `<button type="button" class="tool-btn quiet" data-act="rm" aria-label="Remove ${esc(label)} and the folders inside it">Remove</button></div>`;
      li.querySelector("input").value = row.name;
      li.querySelector("[data-act=up]").disabled = !F.canMove(rows, i, -1);
      li.querySelector("[data-act=down]").disabled = !F.canMove(rows, i, 1);
      li.querySelector("[data-act=out]").disabled = !F.canOutdent(rows, i);
      li.querySelector("[data-act=in]").disabled = !F.canIndent(rows, i);
      li.querySelector("[data-act=add]").disabled = row.level >= F.MAX_LEVEL;
      rowsEl.appendChild(li);
    });
    if (focusIdx != null && rowsEl.children[focusIdx]) {
      const li = rowsEl.children[focusIdx];
      const b = focusAct && li.querySelector(`[data-act=${focusAct}]`);
      (b && !b.disabled ? b : li.querySelector("input")).focus();
    }
    tree();
  }

  rowsEl.addEventListener("input", (e) => {
    if (e.target.dataset.act !== "name") return;
    rows[+e.target.closest("li").dataset.i].name = e.target.value; tree();
  });
  rowsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const i = +b.closest("li").dataset.i, act = b.dataset.act, was = rows;
    let next = i;
    if (act === "up") { rows = F.move(rows, i, -1); next = rows === was ? i : i - sibBefore(was, i); }
    else if (act === "down") { rows = F.move(rows, i, 1); next = rows === was ? i : i + sibAfter(was, i); }
    else if (act === "in") rows = F.indent(rows, i);
    else if (act === "out") rows = F.outdent(rows, i);
    else if (act === "rm") { rows = F.remove(rows, i); next = Math.min(i, rows.length - 1); }
    else if (act === "add") { rows = F.addInside(rows, i); next = i + blockLen(was, i); }
    render(next, act === "rm" || act === "add" ? "name" : act);
    if (act === "rm" && !rows.length) $("#pf-add").focus();
  });
  // Size of the block above or below, to follow a moved folder.
  function blockLen(list, i) { let j = i + 1; while (j < list.length && list[j].level > list[i].level) j++; return j - i; }
  function sibBefore(list, i) { let p = i - 1; while (p >= 0 && list[p].level > list[i].level) p--; return i - p; }
  function sibAfter(list, i) { return blockLen(list, i + blockLen(list, i)); }

  $("#pf-add").addEventListener("click", () => {
    rows = F.addAfter(rows, -1, "New folder");
    render(rows.length - 1, "name");
  });
  $("#pf-reset").addEventListener("click", () => { rows = F.layout(layoutEl.value); render(); statusEl.textContent = ""; });
  layoutEl.addEventListener("change", () => { rows = F.layout(layoutEl.value); note(); render(); statusEl.textContent = ""; });
  nameEl.addEventListener("input", tree);
  $("#pf-dl").addEventListener("click", () => {
    if (!rows.length) { statusEl.textContent = "Add at least one folder first."; return; }
    const b = F.build(rows, nameEl.value);
    C.download(b.zipName, b.zip, "application/zip");
    statusEl.textContent = `Made ${b.zipName} with ${b.paths.length} empty folders in it. Unzip it, then drag the folder into the Project panel in Premiere Pro.`;
  });
  note(); render();
})();
