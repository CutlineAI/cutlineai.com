/* The page part of the After Effects expressions sheet. Plain JS. Each Copy button copies the code block in its own card. */
(() => {
  const root = document.getElementById("ex-tool"), C = window.CutlineTools;
  if (!root || !C) return;
  root.addEventListener("click", (e) => {
    const b = e.target.closest(".ex-copy"); if (!b) return;
    const code = b.closest(".ex").querySelector("code");
    C.copy(code.textContent, b, "Copy expression");
  });
})();
