/* Paper edit maths and file formats for the free paper edit template. No libraries. Loads in the browser (window.CutlinePE) and in Node (module.exports).
   A row is { tin, tout, speaker, line, note, mark }. Timecode maths comes from timecode.js. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./timecode.js"));
  else root.CutlinePE = factory(root.CutlineTC);
})(typeof self !== "undefined" ? self : this, function (T) {
  "use strict";

  var MARKS = ["keep", "maybe", "cut"];
  var COLUMNS = ["In", "Out", "Speaker", "Line", "Note", "Mark"];

  function blankRow() { return { tin: "", tout: "", speaker: "", line: "", note: "", mark: "maybe" }; }
  function cleanMark(m) { m = String(m == null ? "" : m).trim().toLowerCase(); return MARKS.indexOf(m) >= 0 ? m : "maybe"; }

  // A row with nothing typed in it. It is left out of the counts.
  function isBlank(r) { return !(r.tin || "").trim() && !(r.tout || "").trim() && !(r.speaker || "").trim() && !(r.line || "").trim() && !(r.note || "").trim(); }

  // Length of one row in frames. Returns {frames} or {error} or {empty:true} when both times are blank.
  function rowFrames(row, rate) {
    var a = String(row.tin || "").trim(), b = String(row.tout || "").trim();
    if (!a && !b) return { empty: true };
    if (!a) return { error: "Add an in point." };
    if (!b) return { error: "Add an out point." };
    var pa = T.parse(a, rate), pb = T.parse(b, rate);
    if (pa.error) return { error: "In: " + pa.error };
    if (pb.error) return { error: "Out: " + pb.error };
    if (pb.frames <= pa.frames) return { error: "The out point has to be after the in point." };
    return { frames: pb.frames - pa.frames };
  }

  // Total of the rows marked keep. Rows marked keep with no usable length are listed in "skipped" and left out of the total.
  function totals(rows, rate) {
    var out = { frames: 0, keep: 0, maybe: 0, cut: 0, counted: 0, skipped: [] };
    rows.forEach(function (r, i) {
      if (isBlank(r)) return;
      var m = cleanMark(r.mark); out[m]++;
      if (m !== "keep") return;
      var f = rowFrames(r, rate);
      if (f.frames) { out.frames += f.frames; out.counted++; } else out.skipped.push(i);
    });
    return out;
  }

  function csvCell(v) {
    v = String(v == null ? "" : v);
    return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }
  function toCSV(rows) {
    var lines = [COLUMNS.join(",")];
    rows.forEach(function (r) {
      lines.push([r.tin, r.tout, r.speaker, r.line, r.note, cleanMark(r.mark)].map(csvCell).join(","));
    });
    return lines.join("\r\n") + "\r\n";
  }

  // Split CSV text into records of cells. Handles quotes, doubled quotes, and line breaks inside quotes.
  function splitCSV(text, delim) {
    var recs = [], rec = [], cell = "", q = false, i = 0, c;
    for (; i < text.length; i++) {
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
    return recs.filter(function (r) { return !(r.length === 1 && r[0].trim() === ""); });
  }

  // Rows from CSV text. The first line is used as a header when it names the columns; otherwise the columns are taken in order.
  function parseCSV(text) {
    text = String(text || "").replace(/^\uFEFF/, "");
    var first = text.split(/\r\n|\r|\n/)[0] || "";
    var counts = { ",": 0, ";": 0, "\t": 0 };
    first.split("").forEach(function (ch) { if (ch in counts) counts[ch]++; });
    var delim = counts[","] >= counts[";"] && counts[","] >= counts["\t"] ? "," : (counts[";"] >= counts["\t"] ? ";" : "\t");
    var recs = splitCSV(text, delim);
    if (!recs.length) return [];
    var idx = { tin: 0, tout: 1, speaker: 2, line: 3, note: 4, mark: 5 };
    var names = { in: "tin", out: "tout", speaker: "speaker", line: "line", note: "note", mark: "mark" };
    var head = recs[0].map(function (h) { return h.trim().toLowerCase(); });
    var hits = head.filter(function (h) { return h in names; }).length;
    if (hits >= 3 && head.indexOf("in") >= 0 && head.indexOf("out") >= 0) {
      idx = {};
      head.forEach(function (h, i) { if (h in names && !(names[h] in idx)) idx[names[h]] = i; });
      recs.shift();
    }
    return recs.map(function (rec) {
      var r = blankRow();
      Object.keys(idx).forEach(function (k) { var v = rec[idx[k]]; if (v != null) r[k] = k === "mark" ? cleanMark(v) : v.trim(); });
      return r;
    });
  }

  function toText(rows, rate) {
    var t = totals(rows, rate), lines = ["PAPER EDIT at " + rate.label, ""];
    rows.forEach(function (r, i) {
      var f = rowFrames(r, rate);
      var span = (r.tin || "--") + " to " + (r.tout || "--") + (f.frames ? " (" + T.format(f.frames, rate) + ")" : "");
      var what = (r.speaker ? r.speaker + ": " : "") + (r.line || "");
      lines.push((i + 1) + ". [" + cleanMark(r.mark).toUpperCase() + "] " + span);
      if (what) lines.push("   " + what.replace(/\r?\n/g, " "));
      if (r.note) lines.push("   Note: " + r.note.replace(/\r?\n/g, " "));
    });
    lines.push("", "Keep total: " + T.format(t.frames, rate) + " (" + t.counted + " of " + t.keep + " keep rows counted)");
    return lines.join("\n") + "\n";
  }

  return { MARKS: MARKS, COLUMNS: COLUMNS, blankRow: blankRow, isBlank: isBlank, cleanMark: cleanMark, rowFrames: rowFrames, totals: totals, toCSV: toCSV, parseCSV: parseCSV, toText: toText };
});
