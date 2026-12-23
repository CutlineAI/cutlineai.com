/* Timecode maths for the free timecode calculator. No libraries. Loads in the browser (window.CutlineTC) and in Node (module.exports).
   Everything is done on whole frame counts. A timecode is turned into frames, the sums are done on frames, and frames are turned back into timecode. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CutlineTC = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // num/den is the exact frame rate. tb is the timebase (frames counted per timecode second). drop is the frame numbers skipped each minute.
  var RATES = [
    { id: "23.976", label: "23.976 fps", num: 24000, den: 1001, tb: 24, drop: 0 },
    { id: "24", label: "24 fps", num: 24, den: 1, tb: 24, drop: 0 },
    { id: "25", label: "25 fps", num: 25, den: 1, tb: 25, drop: 0 },
    { id: "29.97df", label: "29.97 fps drop-frame", num: 30000, den: 1001, tb: 30, drop: 2 },
    { id: "29.97", label: "29.97 fps non-drop", num: 30000, den: 1001, tb: 30, drop: 0 },
    { id: "30", label: "30 fps", num: 30, den: 1, tb: 30, drop: 0 },
    { id: "50", label: "50 fps", num: 50, den: 1, tb: 50, drop: 0 },
    { id: "59.94df", label: "59.94 fps drop-frame", num: 60000, den: 1001, tb: 60, drop: 4 },
    { id: "59.94", label: "59.94 fps non-drop", num: 60000, den: 1001, tb: 60, drop: 0 },
    { id: "60", label: "60 fps", num: 60, den: 1, tb: 60, drop: 0 }
  ];

  function getRate(id) {
    for (var i = 0; i < RATES.length; i++) if (RATES[i].id === id) return RATES[i];
    throw new Error("Unknown frame rate: " + id);
  }
  function rateOf(r) { return typeof r === "string" ? getRate(r) : r; }

  function pad(n, w) { var s = String(n); while (s.length < w) s = "0" + s; return s; }
  function fieldWidth(rate) { return rate.tb > 99 ? 3 : 2; }

  // Timecode parts to a frame count (never negative). Returns {frames} or {error, suggest}.
  function partsToFrames(rate, h, m, s, f) {
    rate = rateOf(rate);
    var tb = rate.tb, d = rate.drop;
    if (m > 59) return { error: "Minutes go from 0 to 59." };
    if (s > 59) return { error: "Seconds go from 0 to 59." };
    if (f >= tb) return { error: "At " + rate.label + " the frames go from 0 to " + (tb - 1) + "." };
    if (d && s === 0 && m % 10 !== 0 && f < d) {
      var nf = d;
      return { error: "Frame " + pad(f, 2) + " does not exist at the start of minute " + m + " in " + rate.label + ". The first frame there is " + pad(nf, 2) + ".", suggest: partsToFrames(rate, h, m, s, nf).frames };
    }
    var totalMinutes = h * 60 + m;
    var frames = (totalMinutes * 60 + s) * tb + f;
    if (d) frames -= d * (totalMinutes - Math.floor(totalMinutes / 10));
    return { frames: frames };
  }

  // A frame count (zero or more) to {h, m, s, f}.
  function absFramesToParts(frames, rate) {
    var tb = rate.tb, d = rate.drop, n = frames;
    if (d) {
      var perMin = tb * 60 - d;
      var per10 = perMin * 10 + d;
      var blocks = Math.floor(n / per10);
      var rem = n % per10;
      n += 9 * d * blocks;
      if (rem > d) n += d * Math.floor((rem - d) / perMin);
    }
    var f = n % tb;
    var secs = Math.floor(n / tb);
    return { h: Math.floor(secs / 3600), m: Math.floor(secs / 60) % 60, s: secs % 60, f: f };
  }

  // Frames to timecode text. Negative counts get a leading minus. Drop-frame uses ; before the frames.
  function format(frames, rate) {
    rate = rateOf(rate);
    var neg = frames < 0, p = absFramesToParts(Math.abs(frames), rate);
    var w = fieldWidth(rate);
    return (neg ? "-" : "") + pad(p.h, 2) + ":" + pad(p.m, 2) + ":" + pad(p.s, 2) + (rate.drop ? ";" : ":") + pad(p.f, w);
  }

  // Forgiving input. Accepts 1:02:03:04, 01020304, 1.2.3.4, 1;02;03;04, 3:04 (missing left fields are zero), a leading + or -.
  function parse(text, rate) {
    rate = rateOf(rate);
    var t = String(text == null ? "" : text).trim();
    if (!t) return { error: "Type a timecode, for example 01:02:03:04." };
    // A plus or minus sign and a bare number is that many frames, as in Premiere Pro: +100 is 100 frames.
    var grouped = /^[0-9]{1,3}(,[0-9]{3})+$/;
    var count = /^([-+\u2212\u2013])\s*([0-9]+|[0-9]{1,3}(,[0-9]{3})+)$/.exec(t);
    if (count) {
      var digits = count[2].replace(/,/g, "");
      if (digits.length > 8) return { error: "That is too many frames. Use up to 8 digits." };
      return { frames: (count[1] === "+" ? 1 : -1) * parseInt(digits, 10) };
    }
    if (grouped.test(t)) return { error: "For a number of frames, put a plus or minus sign first, such as +" + t + "." };
    var sign = 1;
    if (/^[-\u2212\u2013]/.test(t)) { sign = -1; t = t.slice(1).trim(); }
    else if (t.charAt(0) === "+") t = t.slice(1).trim();
    if (!t) return { error: "Type a timecode after the minus sign." };
    if (/[^0-9:;.,\s]/.test(t)) return { error: "Use numbers only, with a colon, dot or semicolon between them, for example 01:02:03:04." };

    var semi = t.indexOf(";") !== -1;
    var parts;
    if (/^[0-9]+$/.test(t)) {
      if (t.length > 8) return { error: "Too many digits. A timecode has up to 8 digits, as in 01020304." };
      t = pad(t, 8);
      parts = [t.slice(0, 2), t.slice(2, 4), t.slice(4, 6), t.slice(6, 8)];
    } else {
      t = t.replace(/\s*([:;.,])\s*/g, "$1");
      if (/[:;.,]{2}/.test(t)) return { error: "Two separators in a row. Use one between each pair of numbers." };
      if (/[:;.,]$/.test(t)) return { error: "The timecode ends with a separator. Add the number after it." };
      if (/^[:;.,]/.test(t)) return { error: "The timecode starts with a separator. Start with a number." };
      parts = t.split(/[:;.,\s]+/);
      if (parts.length > 4) return { error: "Too many parts. A timecode has hours, minutes, seconds and frames." };
      if (parts.some(function (x, i) { return x.length > (parts.length === 4 && i === 0 ? 4 : 3); })) return { error: "One of the numbers is too long." };
      while (parts.length < 4) parts.unshift("0");
    }
    // A semicolon (or any drop-frame mark) only makes sense at a drop-frame rate.
    if (semi && !rate.drop) {
      var alt = rate.num === 30000 ? "Pick 29.97 drop-frame, or use a colon before the frames." : rate.num === 60000 ? "Pick 59.94 drop-frame, or use a colon before the frames." : "That rate has no drop-frame, so use a colon before the frames.";
      return { error: "A semicolon means drop-frame, but " + rate.label + " is not drop-frame. " + alt };
    }
    var n = parts.map(function (x) { return parseInt(x, 10); });
    var r = partsToFrames(rate, n[0], n[1], n[2], n[3]);
    if (r.error) return r;
    return { frames: sign * r.frames };
  }

  // Real time as hh:mm:ss.mmm, from the exact rate (frames * den / num), rounded to the nearest millisecond.
  function millis(frames, rate) {
    rate = rateOf(rate);
    var a = Math.abs(frames);
    var ms = Math.round(a * rate.den * 1000 / rate.num);
    return frames < 0 ? -ms : ms;
  }
  function formatMillis(ms) {
    var neg = ms < 0, a = Math.abs(ms);
    var h = Math.floor(a / 3600000), m = Math.floor(a / 60000) % 60, s = Math.floor(a / 1000) % 60, x = a % 1000;
    return (neg ? "-" : "") + pad(h, 2) + ":" + pad(m, 2) + ":" + pad(s, 2) + "." + pad(x, 3);
  }
  function formatReal(frames, rate) { return formatMillis(millis(frames, rate)); }

  // rows: [{sign: 1 or -1, text}]. Blank rows are skipped. Returns {ok, frames, errors:[{index, message}], used}.
  function sum(rows, rate) {
    rate = rateOf(rate);
    var total = 0, errors = [], used = 0;
    rows.forEach(function (row, i) {
      if (!String(row.text || "").trim()) return;
      var r = parse(row.text, rate);
      if (r.error) { errors.push({ index: i, message: r.error }); return; }
      total += (row.sign < 0 ? -1 : 1) * r.frames; used++;
    });
    return errors.length ? { ok: false, errors: errors } : { ok: true, frames: total, used: used };
  }

  // Same frame count: every frame is kept and read at the new rate. Real time changes.
  function convertSameFrames(frames, from, to) {
    to = rateOf(to);
    return { frames: frames, timecode: format(frames, to), real: formatReal(frames, to) };
  }

  // Same real time: the frame count is scaled to the new rate and rounded to the nearest frame (halves go away from zero).
  function convertSameTime(frames, from, to) {
    from = rateOf(from); to = rateOf(to);
    var neg = frames < 0, a = BigInt(Math.abs(frames));
    var num = a * BigInt(from.den) * BigInt(to.num);
    var den = BigInt(from.num) * BigInt(to.den);
    var q = (2n * num + den) / (2n * den);
    var out = Number(q) * (neg ? -1 : 1);
    return { frames: out, timecode: format(out, to), real: formatReal(out, to), offMillis: Math.abs(millis(out, to)) - Math.abs(millis(frames, from)) };
  }

  return { RATES: RATES, getRate: getRate, parse: parse, format: format, partsToFrames: partsToFrames, millis: millis, formatMillis: formatMillis,
           formatReal: formatReal, sum: sum, convertSameFrames: convertSameFrames, convertSameTime: convertSameTime };
});
