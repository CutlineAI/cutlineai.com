/* Small helpers shared by the free tools pages: copy to the clipboard, save a text file. Plain JS. */
(() => {
  async function copy(text, btn, label) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;left:-9999px";
      document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch (e2) {} ta.remove();
    }
    if (btn) {
      btn.textContent = ok ? "Copied" : "Copy failed. Select it by hand.";
      setTimeout(() => { btn.textContent = label; }, 1600);
    }
    return ok;
  }
  function download(name, text, mime) {
    const url = URL.createObjectURL(new Blob([text], { type: mime || "text/plain" }));
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  window.CutlineTools = { copy, download };
})();
