/* The page part of "transcript to paper edit". The prompt itself is in paper-prompt.js. */
(() => {
  const P = window.CutlinePrompt, C = window.CutlineTools;
  const $ = (s) => document.querySelector(s);
  const about = $("#tp-about"), mins = $("#tp-mins"), out = $("#tp-out"), btn = $("#tp-copy"), drop = $("#tp-drop");
  if (!out) return;
  const draw = () => { out.value = P.build({ about: about.value, minutes: mins.value, drop: drop.value }); };
  about.addEventListener("input", draw);
  mins.addEventListener("input", draw);
  drop.addEventListener("change", draw);
  btn.addEventListener("click", () => C.copy(out.value, btn, "Copy prompt"));
  draw();
})();
