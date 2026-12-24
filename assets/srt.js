/* SRT checker and fixer for the free SRT checker tool. No libraries. Loads in the browser (window.CutlineSRT) and in Node (module.exports).
   What each finding says about Premiere comes from the 20 Dec 2026 test (Premiere Pro Beta 27.1, Mac, 28 caption files). Where the test did not read the words back, the text only warns. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CutlineSRT = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var SEV = { refuse: 0, short: 1, warn: 2, note: 3 };
  var SEV_LABEL = { refuse: "Premiere will refuse this file", short: "Premiere will cut this file short", warn: "Warnings", note: "Notes" };

  var REFUSED = "In our test Premiere refused a file like this. It imported nothing.";
  var CUT = "In our test Premiere took a file like this in, but cut it short.";
  var WHOLE = "In our test Premiere took a file like this in whole. We did not read back the words, so it can still come in wrong.";
  var UNTESTED = "We have not tested this in Premiere, so it may come in wrong.";

  // code: [severity, title, why, what the fixer does (null when it leaves it alone)]
  var INFO = {
    "blank-top": ["refuse", "Blank lines at the top of the file", REFUSED, "Removed the blank lines at the top."],
    "webvtt-header": ["refuse", "A WEBVTT header (this is a .vtt file with an .srt name)", REFUSED, "Removed the WEBVTT header."],
    "cr-line-ends": ["refuse", "Old Mac line ends (a carriage return and nothing else)", REFUSED, "Changed the line ends to the standard kind."],
    "no-number": ["refuse", "A cue has no number", REFUSED, "Added the missing cue numbers."],
    "short-arrow": ["refuse", "The arrow is -> and should be -->", REFUSED, "Changed -> to -->."],
    "tight-arrow": ["refuse", "No spaces around the arrow", REFUSED, "Put a space each side of the arrow."],

    "end-before-start": ["short", "The end time is before the start time", CUT + " It stopped at the bad cue and kept only what came before it.", null],
    "not-utf8": ["short", "The text is not UTF-8. It is probably Latin-1 or Windows-1252", CUT + " The files with this problem ended at 9 s and 3 s, when they should have ended at 12.5 s.", "Re-saved the text as UTF-8, reading it as Windows-1252. Check the accented letters and curly quotes."],
    "short-ms": ["short", "The milliseconds have fewer than three digits (,50 for ,500)", CUT + " It read the times differently: the caption ended at 12.03 s, when it should have ended at 12.5 s.", "Padded the milliseconds to three digits, so ,50 became ,500."],

    "dot-ms": ["warn", "A dot before the milliseconds, where SRT uses a comma", WHOLE, "Changed the dot before the milliseconds to a comma."],
    "no-blank-between": ["warn", "No blank line between two cues", WHOLE, "Put a blank line between cues."],
    "overlap": ["warn", "A cue starts before the one before it has ended", WHOLE + " This tool does not change times. Decide which time is right.", null],
    "out-of-order": ["warn", "A cue starts before the one before it", WHOLE + " This tool does not change times or move cues. Decide what is right.", null],
    "missing-hours": ["warn", "A time has no hours (00:01,000)", WHOLE, "Added 00: hours to the times that had none."],
    "empty-cue": ["warn", "A cue has no text", WHOLE, null],
    "extra-blank-lines": ["warn", "More than one blank line between cues", WHOLE, "Cut the extra blank lines between cues down to one."],
    "html-tags": ["warn", "Tags like <i> or <font> in the text", WHOLE + " Left as they are.", null],
    "no-final-newline": ["warn", "The file does not end with a new line", WHOLE, "Added a new line at the end."],
    "number-order": ["warn", "A cue number is not the next number in order", WHOLE, "Numbered the cues again from 1."],
    "blank-in-cue": ["warn", "A blank row inside a cue", WHOLE + " Left as it is.", null],
    "position-code": ["warn", "A code in curly brackets in the text, like {\\an8}", WHOLE + " Left as it is.", null],
    "extra-after-times": ["warn", "Extra text after the times on the same line", WHOLE, "Removed the extra text after the times (cue settings such as position)."],

    "arrow-spacing": ["warn", "The spaces around the arrow are not one space each side", UNTESTED, "Put one space each side of the arrow."],
    "mixed-line-ends": ["warn", "More than one kind of line end in the same file", UNTESTED, "Changed all the line ends to one kind."],
    "unpadded": ["warn", "A time has a number with one digit where SRT uses two", UNTESTED, "Padded the single digits in times to two."],
    "no-ms": ["warn", "A time has no milliseconds", UNTESTED, "Added ,000 to the times with no milliseconds."],
    "long-ms": ["warn", "A time has more than three digits of milliseconds", UNTESTED, null],
    "time-range": ["warn", "A time has minutes or seconds of 60 or more", UNTESTED, null],
    "zero-length": ["warn", "A cue ends at the same moment it starts", UNTESTED, null],
    "bad-timing": ["warn", "A time line this tool cannot read", "SRT times look like 00:00:05,000 --> 00:00:07,000. Correct this line by hand and check the file again. Until then this cue is counted as part of the one before it, so the fix is switched off.", null],
    "junk-before-first-cue": ["warn", "Text before the first cue", UNTESTED, null],
    "cue-label": ["warn", "A cue has a name where its number should be", UNTESTED, "Replaced cue names with numbers."],
    "replacement-char": ["warn", "The text has the replacement character, which marks a letter that was lost", UNTESTED, null],
    "utf16-no-bom": ["warn", "The text looks like UTF-16 with no byte-order mark", UNTESTED, "Re-saved the text as UTF-8."],
    "no-cues": ["warn", "No cues found. There is no time line this tool can read", "Premiere would have nothing to import from this.", null],

    "utf8-bom": ["note", "UTF-8 with a byte-order mark (BOM)", "In our test Premiere took a file like this in whole. Some other programs show the mark as odd characters at the start.", "Saved the file without the byte-order mark."],
    "utf16": ["note", "UTF-16 text", "In our test Premiere took a file like this in whole. Many other tools expect UTF-8.", "Re-saved the text as UTF-8."]
  };

  function sevOf(code) { return INFO[code][0]; }
  function fixText(code) { return INFO[code][3]; }

  // ---------- reading bytes ----------
  function firstInvalidUtf8(b, from) {
    var i = from || 0, n = b.length;
    while (i < n) {
      var c = b[i];
      if (c < 0x80) { i++; continue; }
      var need = c >= 0xC2 && c <= 0xDF ? 1 : c >= 0xE0 && c <= 0xEF ? 2 : c >= 0xF0 && c <= 0xF4 ? 3 : -1;
      if (need < 0 || i + need >= n) return i;
      for (var k = 1; k <= need; k++) if ((b[i + k] & 0xC0) !== 0x80) return i;
      if (c === 0xE0 && b[i + 1] < 0xA0) return i;
      if (c === 0xED && b[i + 1] > 0x9F) return i;
      if (c === 0xF0 && b[i + 1] < 0x90) return i;
      if (c === 0xF4 && b[i + 1] > 0x8F) return i;
      i += need + 1;
    }
    return -1;
  }

  function lineAtByte(b, off) {
    var line = 1;
    for (var i = 0; i < off && i < b.length; i++) {
      if (b[i] === 10) line++;
      else if (b[i] === 13 && b[i + 1] !== 10) line++;
    }
    return line;
  }

  function latin1(b) { var s = ""; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return s; }
  function decodeAs(label, b) {
    try { return new TextDecoder(label).decode(b); } catch (e) { return latin1(b); }
  }

  // Returns { text, enc, invalidLine }. enc: utf8, utf8-bom, utf16le, utf16be, utf16-no-bom, not-utf8.
  function decodeBytes(b) {
    if (b.length >= 3 && b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF) return { text: decodeAs("utf-8", b.subarray(3)), enc: "utf8-bom" };
    if (b.length >= 2 && b[0] === 0xFF && b[1] === 0xFE) return { text: decodeAs("utf-16le", b.subarray(2)), enc: "utf16le" };
    if (b.length >= 2 && b[0] === 0xFE && b[1] === 0xFF) return { text: decodeAs("utf-16be", b.subarray(2)), enc: "utf16be" };
    var odd = 0, even = 0, n = Math.min(b.length, 4000);
    for (var i = 0; i < n; i++) if (b[i] === 0) { if (i % 2) odd++; else even++; }
    if (n >= 4 && (odd + even) > n * 0.2) {
      var le = odd >= even;
      return { text: decodeAs(le ? "utf-16le" : "utf-16be", b), enc: "utf16-no-bom" };
    }
    var bad = firstInvalidUtf8(b, 0);
    if (bad < 0) return { text: decodeAs("utf-8", b), enc: "utf8" };
    return { text: decodeAs("windows-1252", b), enc: "not-utf8", invalidLine: lineAtByte(b, bad) };
  }

  // ---------- reading the text ----------
  var TS = "(?:(\\d+):)?(\\d+):(\\d+)(?:([.,])(\\d*))?";
  var TIMING = new RegExp("^\\s*" + TS + "(\\s*)(-{1,2}>)(\\s*)" + TS + "(.*)$");

  function pad(s, n) { s = String(s); while (s.length < n) s = "0" + s; return s; }
  function padEnd(s, n) { s = String(s); while (s.length < n) s += "0"; return s; }
  function canonTime(h, m, s, ms) {
    return pad(h === undefined ? "0" : h, 2) + ":" + pad(m, 2) + ":" + pad(s, 2) + "," + (ms === undefined || ms === "" ? "000" : (ms.length < 3 ? padEnd(ms, 3) : ms));
  }
  function msValue(h, m, s, ms) {
    return (h === undefined ? 0 : +h) * 3600000 + (+m) * 60000 + (+s) * 1000 + (ms ? Math.round(parseFloat("0." + ms) * 1000 * 1000) / 1000 : 0);
  }

  function endings(text) {
    var crlf = (text.match(/\r\n/g) || []).length;
    var rest = text.replace(/\r\n/g, "");
    return { crlf: crlf, cr: (rest.match(/\r/g) || []).length, lf: (rest.match(/\n/g) || []).length };
  }

  // Reads the text into cues and lists every problem. opts: { enc, invalidLine }
  function check(text, opts) {
    opts = opts || {};
    var enc = opts.enc || "utf8";
    var findings = [];
    function add(code, line, cue, detail) { findings.push({ code: code, sev: sevOf(code), line: line == null ? null : line, cue: cue == null ? null : cue, detail: detail || "" }); }

    if (enc === "utf8-bom") add("utf8-bom", 1, null);
    if (enc === "utf16le" || enc === "utf16be") add("utf16", 1, null);
    if (enc === "utf16-no-bom") add("utf16-no-bom", 1, null);
    if (enc === "not-utf8") add("not-utf8", opts.invalidLine || null, null);
    if (enc !== "not-utf8" && text.indexOf("\uFFFD") >= 0) add("replacement-char", text.slice(0, text.indexOf("\uFFFD")).split(/\r\n|\r|\n/).length, null);

    var e = endings(text);
    var eol = "\n";
    if (e.cr > 0 && e.lf === 0 && e.crlf === 0) add("cr-line-ends", null, null);
    else if ((e.cr > 0 ? 1 : 0) + (e.lf > 0 ? 1 : 0) + (e.crlf > 0 ? 1 : 0) > 1) add("mixed-line-ends", null, null);
    else if (e.crlf > 0) eol = "\r\n";

    var lines = text.split(/\r\n|\r|\n/), n = lines.length;
    function blank(i) { return lines[i].trim() === ""; }
    var i0 = 0; while (i0 < n && blank(i0)) i0++;
    if (i0 === n) { add("no-cues", null, null); return finish(); }
    if (i0 > 0) add("blank-top", 1, null, i0 + (i0 === 1 ? " blank line" : " blank lines"));
    var headerEnd = i0;
    if (/^WEBVTT/.test(lines[i0])) { add("webvtt-header", i0 + 1, null); while (headerEnd < n && !blank(headerEnd)) headerEnd++; }

    // Find the time lines.
    var T = [];
    for (var i = headerEnd; i < n; i++) {
      var m = TIMING.exec(lines[i]);
      if (m) T.push({ i: i, m: m });
      else if (/-{1,2}>/.test(lines[i]) && (/\d+:\d+/.test(lines[i]) || /^\s*[\d.,:]+\s*-{1,2}>\s*[\d.,:]+/.test(lines[i]))) add("bad-timing", i + 1, null, lines[i].trim().slice(0, 60));
    }
    if (!T.length) { add("no-cues", null, null); return finish(); }

    // Where each cue starts (its number line if it has one), and its number or name.
    var cues = [], lead = [];
    for (var k = 0; k < T.length; k++) {
      var t = T[k].i, bound = k > 0 ? T[k - 1].i : headerEnd - 1, start = t, num = null, label = null;
      if (t - 1 > bound && /^\s*\d+\s*$/.test(lines[t - 1])) { start = t - 1; num = lines[t - 1].trim(); }
      else if (t - 1 > bound && !blank(t - 1) && (t - 2 <= bound ? k === 0 : blank(t - 2))) { start = t - 1; label = lines[t - 1].trim(); }
      cues.push({ k: k, t: t, start: start, num: num, label: label, m: T[k].m });
    }
    for (var j = headerEnd; j < cues[0].start; j++) if (!blank(j)) lead.push(lines[j]);
    if (lead.length) { for (j = headerEnd; j < cues[0].start; j++) if (!blank(j)) { add("junk-before-first-cue", j + 1, null, lines[j].trim().slice(0, 60)); break; } }

    var prev = null;
    for (k = 0; k < cues.length; k++) {
      var c = cues[k], g = c.m, cueNo = k + 1, seen = {};
      function once(code, line, detail) { if (!seen[code]) { seen[code] = 1; add(code, line, cueNo, detail); } }
      var tl = c.t + 1;
      // text
      var textStart = c.t + 1, textEnd = k + 1 < cues.length ? cues[k + 1].start : n, ee = textEnd;
      while (ee > textStart && blank(ee - 1)) ee--;
      var text_ = lines.slice(textStart, ee), run = textEnd - ee;
      c.text = text_;
      if (k + 1 < cues.length) {
        if (run === 0) once("no-blank-between", cues[k + 1].start + 1);
        else if (run > (text_.length ? 1 : 2)) add("extra-blank-lines", ee + 1, cueNo, run + " blank lines");
      }
      for (j = 0; j < text_.length; j++) if (text_[j].trim() === "") { once("blank-in-cue", textStart + j + 1); break; }
      if (!text_.length) once("empty-cue", tl);
      for (j = 0; j < text_.length; j++) {
        if (/<\/?[A-Za-z][^<>]*>/.test(text_[j])) { once("html-tags", textStart + j + 1, text_[j].trim().slice(0, 50)); }
        if (/\{\\[^}]*\}/.test(text_[j])) { once("position-code", textStart + j + 1, text_[j].trim().slice(0, 50)); }
      }
      // number
      if (c.num !== null) { if (+c.num !== cueNo) once("number-order", c.start + 1, "Number " + c.num + ", expected " + cueNo); }
      else if (c.label !== null) once("cue-label", c.start + 1, c.label.slice(0, 40));
      else once("no-number", tl);
      // the time line
      var hs = [g[1], g[2], g[3], g[4], g[5]], he = [g[9], g[10], g[11], g[12], g[13]], sp1 = g[6], arrow = g[7], sp2 = g[8], rest = (g[14] || "").trim();
      if (arrow === "->") once("short-arrow", tl);
      else if (sp1 === "" && sp2 === "") once("tight-arrow", tl);
      else if (sp1 !== " " || sp2 !== " ") once("arrow-spacing", tl);
      [hs, he].forEach(function (p) {
        var h = p[0], mm = p[1], ss = p[2], sep = p[3], ms = p[4];
        if (h === undefined) once("missing-hours", tl);
        else if (h.length < 2 || mm.length < 2 || ss.length < 2) once("unpadded", tl);
        if (sep === ".") once("dot-ms", tl);
        if (sep === undefined) once("no-ms", tl);
        else if (ms.length > 0 && ms.length < 3) once("short-ms", tl);
        else if (ms.length === 0) once("no-ms", tl);
        else if (ms.length > 3) once("long-ms", tl);
        if (+mm > 59 || +ss > 59) once("time-range", tl);
      });
      if (rest) once("extra-after-times", tl, rest.slice(0, 60));
      var s = msValue(hs[0], hs[1], hs[2], hs[4]), en = msValue(he[0], he[1], he[2], he[4]);
      c.startTxt = canonTime(hs[0], hs[1], hs[2], hs[4]); c.endTxt = canonTime(he[0], he[1], he[2], he[4]);
      c.s = s; c.e = en; c.removed = rest;
      if (en < s) once("end-before-start", tl, "Starts " + c.startTxt + ", ends " + c.endTxt);
      else if (en === s) once("zero-length", tl);
      if (prev) {
        if (s < prev.s) once("out-of-order", tl, "Starts " + c.startTxt + ", the cue before starts " + prev.startTxt);
        else if (prev.e >= prev.s && s < prev.e) once("overlap", tl, "Starts " + c.startTxt + ", the cue before ends " + prev.endTxt);
      }
      prev = c;
    }
    if (!/[\r\n]$/.test(text)) add("no-final-newline", n, null);
    return finish();

    function finish() {
      findings.sort(function (a, b) { return a.sev === b.sev ? ((a.line || 0) - (b.line || 0)) : SEV[a.sev] - SEV[b.sev]; });
      var clean = !findings.some(function (f) { return f.sev !== "note"; });
      return { findings: findings, cues: typeof cues === "undefined" ? [] : cues, lead: typeof lead === "undefined" ? [] : lead, eol: eol, enc: enc, clean: clean, cueCount: typeof cues === "undefined" ? 0 : cues.length };
    }
  }

  function checkBytes(bytes) {
    var d = decodeBytes(bytes);
    var r = check(d.text, { enc: d.enc, invalidLine: d.invalidLine });
    r.text = d.text;
    return r;
  }

  // Groups findings by code, keeping the order (most serious first).
  function groups(findings) {
    var out = [], by = {};
    findings.forEach(function (f) {
      if (!by[f.code]) { by[f.code] = { code: f.code, sev: f.sev, title: INFO[f.code][1], why: INFO[f.code][2], fixable: !!INFO[f.code][3], items: [] }; out.push(by[f.code]); }
      by[f.code].items.push(f);
    });
    out.sort(function (a, b) { return SEV[a.sev] - SEV[b.sev]; });
    return out;
  }

  // The cleaned file. Only mechanical changes. Times that are wrong are left as they are and listed in "left".
  function fix(res) {
    var codes = {};
    res.findings.forEach(function (f) { codes[f.code] = (codes[f.code] || 0) + 1; });
    var eol = res.eol, blocks = [];
    res.cues.forEach(function (c, k) {
      var head = String(k + 1) + eol + c.startTxt + " --> " + c.endTxt;
      blocks.push(c.text.length ? head + eol + c.text.join(eol) : head);
    });
    var out = "";
    if (res.lead && res.lead.length) out += res.lead.join(eol) + eol + eol;
    out += blocks.join(eol + eol) + eol + eol;
    var changes = [], left = [];
    Object.keys(codes).forEach(function (code) {
      if (fixText(code)) changes.push({ code: code, sev: sevOf(code), text: fixText(code), count: codes[code] });
      else left.push(code);
    });
    changes.sort(function (a, b) { return SEV[a.sev] - SEV[b.sev]; });
    var leftF = res.findings.filter(function (f) { return left.indexOf(f.code) >= 0; });
    var bytes = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(out) : Buffer.from(out, "utf8");
    return { text: out, bytes: bytes, changes: changes, left: groups(leftF) };
  }

  // A time line that can't be read would be folded into the cue before it, so nothing is fixed until it is corrected.
  function canFix(res) { return !res.findings.some(function (f) { return f.code === "bad-timing"; }) && res.findings.some(function (f) { return !!INFO[f.code][3]; }); }

  function fixedName(name) {
    var base = String(name || "captions").replace(/\.[^.\\/]*$/, "");
    return (base || "captions") + "-fixed.srt";
  }

  // Cue times and words as plain data, for comparing a file with its fixed copy.
  function cueData(res) {
    return res.cues.map(function (c) { return { s: c.startTxt, e: c.endTxt, text: c.text.slice() }; });
  }

  return { INFO: INFO, SEV: SEV, SEV_LABEL: SEV_LABEL, decodeBytes: decodeBytes, check: check, checkBytes: checkBytes, groups: groups, fix: fix, canFix: canFix, fixedName: fixedName, cueData: cueData };
});
