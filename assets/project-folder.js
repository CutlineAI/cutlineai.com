/* Folder layouts, safe names and a zip writer for the free project folder template. No libraries.
   Loads in the browser (window.CutlineFolders) and in Node (module.exports). A row is { name, level } and level is 0, 1 or 2. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CutlineFolders = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var MAX_LEVEL = 2;

  function r(name, level) { return { name: name, level: level || 0 }; }
  // The general layout is the tree used in the Premiere test (20 Dec 2026).
  var LAYOUTS = [
    {
      id: "general", label: "General edit", note: "Seven folders for most jobs. This is the layout we tested in Premiere.",
      rows: [r("01 Project files"), r("02 Footage"), r("Camera A", 1), r("Camera B", 1), r("03 Audio"), r("Music", 1), r("Sound effects", 1), r("Voice", 1),
        r("04 Graphics"), r("05 Stills"), r("06 Exports"), r("Final", 1), r("Review", 1), r("07 Documents")]
    },
    {
      id: "interview", label: "Interview or documentary", note: "Interviews apart from b-roll and archive, with a place for transcripts and paper edits.",
      rows: [r("01 Project files"), r("02 Interviews"), r("Camera A", 1), r("Camera B", 1), r("Sound recorder", 1), r("03 B-roll"), r("04 Archive and stills"),
        r("05 Audio"), r("Music", 1), r("Sound effects", 1), r("Voice-over", 1), r("Room tone", 1), r("06 Graphics"), r("Titles", 1), r("Lower thirds", 1),
        r("07 Transcripts and paper edits"), r("08 Exports"), r("Rough cuts", 1), r("Review", 1), r("Final", 1), r("09 Documents")]
    },
    {
      id: "social", label: "Short social video", note: "A small layout for short videos that go out in more than one shape.",
      rows: [r("01 Project files"), r("02 Footage"), r("03 Audio"), r("Music", 1), r("Voice", 1), r("04 Graphics"), r("Captions", 1), r("Logos", 1),
        r("05 Exports"), r("Vertical 9x16", 1), r("Square 1x1", 1), r("Landscape 16x9", 1)]
    }
  ];

  function copyRows(rows) { return rows.map(function (x) { return { name: x.name, level: x.level }; }); }
  function layout(id) {
    for (var i = 0; i < LAYOUTS.length; i++) if (LAYOUTS[i].id === id) return copyRows(LAYOUTS[i].rows);
    return copyRows(LAYOUTS[0].rows);
  }

  // A name that is safe to use as a folder on Mac and Windows.
  function cleanName(s, fallback) {
    s = String(s == null ? "" : s);
    if (s.normalize) s = s.normalize("NFC");
    s = s.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/[\/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
    s = s.replace(/^\.+/, "").replace(/[. ]+$/, "").trim();
    if (s.length > 80) s = s.slice(0, 80).trim();
    return s || (fallback || "Folder");
  }

  // Rows to full paths, with every name made safe and no two the same in one folder (a second "Music" becomes "Music 2").
  // Returns [{ path: "A/B/", name, level }] in list order. Every path ends with "/".
  function toPaths(rows, rootName) {
    var base = cleanName(rootName, "Project");
    var out = [{ path: base + "/", name: base, level: -1 }];
    var usedAt = {}; usedAt[base] = {};
    var stack = [base];
    rows.forEach(function (row, i) {
      var level = Math.max(0, Math.min(MAX_LEVEL, row.level | 0));
      if (level > stack.length - 1) level = stack.length - 1;
      var parentPath = stack.slice(0, level + 1).join("/");
      var seen = usedAt[parentPath] || (usedAt[parentPath] = {});
      var name = cleanName(row.name, "Folder"), n = name, k = 2;
      while (seen[n.toLowerCase()]) { n = name + " " + k; k++; }
      seen[n.toLowerCase()] = 1;
      stack = stack.slice(0, level + 1); stack.push(n);
      out.push({ path: stack.join("/") + "/", name: n, level: level });
    });
    return out;
  }

  // ----- editing the list. Each returns a new list, or the same list when the move is not allowed. -----
  function subtreeEnd(rows, i) { var j = i + 1; while (j < rows.length && rows[j].level > rows[i].level) j++; return j; }
  function depthBelow(rows, i) { var e = subtreeEnd(rows, i), d = 0; for (var j = i + 1; j < e; j++) d = Math.max(d, rows[j].level - rows[i].level); return d; }

  function canIndent(rows, i) { return i > 0 && rows[i].level <= rows[i - 1].level && rows[i].level + 1 + depthBelow(rows, i) <= MAX_LEVEL; }
  function indent(rows, i) {
    if (!canIndent(rows, i)) return rows;
    var out = copyRows(rows), e = subtreeEnd(rows, i);
    for (var j = i; j < e; j++) out[j].level++;
    return out;
  }
  function canOutdent(rows, i) { return rows[i].level > 0; }
  function outdent(rows, i) {
    if (!canOutdent(rows, i)) return rows;
    var out = copyRows(rows), e = subtreeEnd(rows, i);
    // later rows that were children of the row above stay where they are, so take the following siblings along
    for (var j = i; j < e; j++) out[j].level--;
    return out;
  }
  // Moves a row, with the folders inside it, above the previous sibling or below the next one.
  function move(rows, i, dir) {
    var lvl = rows[i].level, e = subtreeEnd(rows, i);
    if (dir < 0) {
      var p = i - 1;
      while (p >= 0 && rows[p].level > lvl) p--;
      if (p < 0 || rows[p].level < lvl) return rows;
      return rows.slice(0, p).concat(rows.slice(i, e), rows.slice(p, i), rows.slice(e)).map(function (x) { return { name: x.name, level: x.level }; });
    }
    if (e >= rows.length || rows[e].level < lvl) return rows;
    var e2 = subtreeEnd(rows, e);
    return rows.slice(0, i).concat(rows.slice(e, e2), rows.slice(i, e), rows.slice(e2)).map(function (x) { return { name: x.name, level: x.level }; });
  }
  function canMove(rows, i, dir) { return move(rows, i, dir) !== rows; }
  // Removes a row and the folders inside it.
  function remove(rows, i) { var e = subtreeEnd(rows, i); return rows.slice(0, i).concat(rows.slice(e)).map(function (x) { return { name: x.name, level: x.level }; }); }
  // A new empty folder after row i (and after its folders), at the same level. With no rows, at the top.
  function addAfter(rows, i, name) {
    var lvl = i == null || i < 0 ? 0 : rows[i].level, at = i == null || i < 0 ? rows.length : subtreeEnd(rows, i);
    var out = copyRows(rows); out.splice(at, 0, { name: name || "New folder", level: lvl }); return out;
  }
  function addInside(rows, i, name) {
    if (rows[i].level >= MAX_LEVEL) return rows;
    var out = copyRows(rows); out.splice(subtreeEnd(rows, i), 0, { name: name || "New folder", level: rows[i].level + 1 }); return out;
  }

  // ----- zip: stored entries, UTF-8 names, folders as entries ending in "/" -----
  var TABLE = null;
  function crc32(bytes) {
    if (!TABLE) { TABLE = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; TABLE[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function utf8(s) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(s);
    return new Uint8Array(Buffer.from(s, "utf8"));
  }
  function dosTime(d) { return (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1); }
  function dosDate(d) { return ((Math.max(1980, d.getFullYear()) - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(); }

  // entries: [{ name: "A/B/" }] for a folder or [{ name: "A/file.txt", data: Uint8Array }] for a file. Returns a Uint8Array.
  function makeZip(entries, when) {
    var d = when || new Date(), time = dosTime(d), date = dosDate(d), parts = [], central = [], offset = 0;
    entries.forEach(function (en) {
      var name = utf8(en.name), isDir = /\/$/.test(en.name), data = isDir ? new Uint8Array(0) : en.data, crc = crc32(data);
      var local = new Uint8Array(30 + name.length), v = new DataView(local.buffer);
      v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x0800, true); v.setUint16(8, 0, true);
      v.setUint16(10, time, true); v.setUint16(12, date, true); v.setUint32(14, crc, true); v.setUint32(18, data.length, true); v.setUint32(22, data.length, true);
      v.setUint16(26, name.length, true); v.setUint16(28, 0, true); local.set(name, 30);
      var cen = new Uint8Array(46 + name.length), c = new DataView(cen.buffer);
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, (3 << 8) | 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, time, true); c.setUint16(14, date, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint16(30, 0, true); c.setUint16(32, 0, true); c.setUint16(34, 0, true); c.setUint16(36, 0, true);
      c.setUint32(38, isDir ? (((0o40755 << 16) | 0x10) >>> 0) : ((0o100644 << 16) >>> 0), true); c.setUint32(42, offset, true); cen.set(name, 46);
      parts.push(local, data); central.push(cen); offset += local.length + data.length;
    });
    var cdSize = central.reduce(function (a, b) { return a + b.length; }, 0);
    var end = new Uint8Array(22), e = new DataView(end.buffer);
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, entries.length, true); e.setUint16(10, entries.length, true); e.setUint32(12, cdSize, true); e.setUint32(16, offset, true);
    var all = parts.concat(central, [end]), total = all.reduce(function (a, b) { return a + b.length; }, 0), out = new Uint8Array(total), at = 0;
    all.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  }

  // Rows and a project name to the zip. Empty folders only, no files.
  function build(rows, projectName, when) {
    var paths = toPaths(rows, projectName);
    return { paths: paths, zip: makeZip(paths.map(function (p) { return { name: p.path }; }), when), zipName: cleanName(projectName, "Project") + ".zip" };
  }

  return { MAX_LEVEL: MAX_LEVEL, LAYOUTS: LAYOUTS, layout: layout, cleanName: cleanName, toPaths: toPaths, canIndent: canIndent, indent: indent, canOutdent: canOutdent, outdent: outdent,
    canMove: canMove, move: move, remove: remove, addAfter: addAfter, addInside: addInside, crc32: crc32, makeZip: makeZip, build: build };
});
