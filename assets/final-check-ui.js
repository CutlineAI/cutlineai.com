/* The page part of the final check list. Plain JS. Ticks are kept in this browser only. */
(() => {
  const root = document.getElementById("ck-tool");
  if (!root) return;
  const KEY = "cutline.finalCheck.v1";
  const boxes = [...root.querySelectorAll("[data-ck]")], countEl = root.querySelector("#ck-count");
  let canStore = true;

  function update() {
    const done = boxes.filter((b) => b.checked).length;
    countEl.textContent = `${done} of ${boxes.length} checked` + (done === boxes.length ? ". All done." : ".");
  }
  function save() {
    if (!canStore) return;
    try { localStorage.setItem(KEY, JSON.stringify(boxes.filter((b) => b.checked).map((b) => b.id))); } catch (e) { canStore = false; }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(saved)) boxes.forEach((b) => { b.checked = saved.indexOf(b.id) >= 0; });
  } catch (e) { canStore = false; }

  root.addEventListener("change", (e) => { if (e.target.matches("[data-ck]")) { update(); save(); } });
  root.querySelector("#ck-reset").addEventListener("click", () => { boxes.forEach((b) => { b.checked = false; }); update(); save(); });
  root.querySelector("#ck-print").addEventListener("click", () => window.print());
  update();
})();
