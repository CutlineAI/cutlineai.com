/* Ad tracing: passes utm_* from this page's address to the Gumroad buy links. No cookies, no storage. */
(function () {
  var here = new URLSearchParams(location.search), keep = [];
  ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
    var v = here.get(k);
    if (v && /^[\w.\-]{1,60}$/.test(v)) keep.push([k, v]);
  });
  if (!keep.length) return;
  function tag(a) {
    try {
      var u = new URL(a.href);
      if (u.hostname !== "cutlineai.gumroad.com") return;
      keep.forEach(function (p) { u.searchParams.set(p[0], p[1]); });
      if (a.href !== u.href) a.href = u.href;
    } catch (e) {}
  }
  function all() { Array.prototype.forEach.call(document.querySelectorAll("a[href]"), tag); }
  all();
  addEventListener("load", all);
  // links made or changed after loading: tag them as they are pressed
  ["pointerdown", "click", "auxclick", "contextmenu"].forEach(function (t) {
    document.addEventListener(t, function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (a) tag(a);
    }, true);
  });
})();
