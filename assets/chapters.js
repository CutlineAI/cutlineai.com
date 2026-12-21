/* Premiere marker export (CSV) to YouTube chapter lines. No libraries. Loads in the browser (window.CutlineChapters) and in Node (module.exports).
   Format checked against a real File > Export > Markers file from Premiere Pro Beta 27.1: UTF-8 with a BOM, header
   "Marker Name,Description,In,Out,Duration,Marker Type", times HH:MM:SS:FF, no frame rate in the file.
   YouTube's rules (support.google.com/youtube/answer/9884579): first line 00:00, at least three, ascending, each 10 seconds or more. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CutlineChapters = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var MIN = 10;

  // Bytes of a file to text: UTF-8, or UTF-16 when it starts with a byte-order mark.
  function decode(bytes) {
    var u = new Uint8Array(bytes);
    var enc = u[0] === 0xff && u[1] === 0xfe ? "utf-16le" : (u[0] === 0xfe && u[1] === 0xff ? "utf-16be" : "utf-8");
    return new TextDecoder(enc).decode(u);
  }

  function records(text, delim) {
    var recs = [], rec = [], cell = "", q = false, i, c;
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"' && cell === "") q = true;
      else if (c === delim) { rec.push(cell); cell = ""; }
      else if (c === "\r" || c === "\n") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        rec.push(cell); cell = ""; recs.push(rec); rec = [];
      } else cell += c;
    }
    if (cell !== "" || rec.length) { rec.push(cell); recs.push(rec); }
    return recs.filter(function (r) { return r.join("").trim() !== ""; });
  }

  // "01:02:05:13" (or with ; for drop-frame) to whole timecode seconds. Frames are dropped. null when it isn't a timecode.
  function seconds(tc) {
    var m = /^\s*(\d{1,2})[:;](\d\d)[:;](\d\d)[:;]\d{2,3}\s*$/.exec(String(tc || ""));
    return m ? m[1] * 3600 + m[2] * 60 + Number(m[3]) : null;
  }

  function oneLine(s) { return String(s || "").replace(/\s+/g, " ").trim(); }

  // Returns {markers: [{sec, title}], skipped: n} or {error}.
  function parse(text) {
    text = String(text || "").replace(/^\uFEFF/, "");
    var first = text.split(/\r\n|\r|\n/)[0] || "";
    var recs = records(text, first.indexOf("\t") >= 0 ? "\t" : ",");
    if (!recs.length) return { error: "There is nothing in that file." };
    var head = recs[0].map(function (h) { return h.trim().toLowerCase(); });
    var iName = head.indexOf("marker name"), iDesc = head.indexOf("description"), iIn = head.indexOf("in");
    if (iName < 0 || iIn < 0) return { error: "That doesn't look like a Premiere marker export. Its first line should name the columns Marker Name and In. In Premiere, choose File > Export > Markers and save as CSV." };
    var out = [], skipped = 0;
    recs.slice(1).forEach(function (r) {
      var sec = seconds(r[iIn]);
      if (sec == null) { skipped++; return; }
      out.push({ sec: sec, title: oneLine(r[iName]) || oneLine(iDesc >= 0 ? r[iDesc] : "") });
    });
    if (!out.length) return { error: "No markers with a time were found in that file." };
    return { markers: out, skipped: skipped };
  }

  function stamp(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60;
    var p = function (n) { return n < 10 ? "0" + n : String(n); };
    return (h ? h + ":" : "") + p(m) + ":" + p(s);
  }

  // opts: {start: "01:00:00:00" (the sequence's first timecode), ntsc: true for 23.976, 29.97 non-drop and 59.94 non-drop}
  // Returns {lines, text, added, left: [{at, title, why}], warnings} or {error}.
  function build(markers, opts) {
    opts = opts || {};
    var startText = String(opts.start || "").trim(), start = 0;
    if (startText) { start = seconds(startText); if (start == null) return { error: "Type the start timecode as four numbers, for example 01:00:00:00." }; }
    var left = [], kept = [], warnings = [], added = false, moved = null;
    var list = markers.map(function (m) {
      var tc = m.sec - start;
      // Non-drop NTSC rates count slower than the clock: one timecode second lasts 1.001 real seconds.
      return { sec: tc < 0 ? -1 : Math.floor(opts.ntsc ? tc * 1.001 : tc), title: m.title };
    }).sort(function (a, b) { return a.sec - b.sec; });
    list.forEach(function (m) {
      if (m.sec < 0) { left.push({ at: "", title: m.title, why: "it is before the start timecode" }); return; }
      if (!kept.length && m.sec > 0) {
        if (m.sec < MIN) { moved = { at: stamp(m.sec), title: m.title }; m = { sec: 0, title: m.title }; }
        else { kept.push({ sec: 0, title: "Start" }); added = true; }
      }
      var prev = kept[kept.length - 1];
      if (prev && m.sec - prev.sec < MIN) { left.push({ at: stamp(m.sec), title: m.title, why: "it is less than 10 seconds after the chapter before it" }); return; }
      kept.push(m);
    });
    var lines = kept.map(function (m, i) { return stamp(m.sec) + " " + (m.title || "Chapter " + (i + 1)); });
    if (lines.length < 3) warnings.push("YouTube needs at least three chapters. This list has " + lines.length + ".");
    if (!startText && kept.length && markers[0].sec >= 3600 && Math.min.apply(null, markers.map(function (m) { return m.sec; })) >= 3600) warnings.push("Every marker is an hour or more in. If your sequence starts at 01:00:00:00, type that as the start timecode.");
    return { lines: lines, text: lines.join("\n"), added: added, moved: moved, left: left, warnings: warnings };
  }

  return { MIN: MIN, decode: decode, seconds: seconds, parse: parse, stamp: stamp, build: build };
});
