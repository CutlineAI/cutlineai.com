/* The prompt for the free "transcript to paper edit" page. No libraries. Loads in the browser (window.CutlinePrompt) and in Node (module.exports). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CutlinePrompt = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function build(opts) {
    opts = opts || {};
    var about = String(opts.about || "").replace(/\s+/g, " ").trim();
    var first = { "29.97": "02", "59.94": "04" }[opts.drop];
    var mins = parseFloat(String(opts.minutes || "").replace(",", "."));
    var target = mins > 0 ? "about " + mins + (mins === 1 ? " minute" : " minutes") : "whatever the material supports, and tell me what length you chose";
    return [
      "Help me make a paper edit from the timecoded transcript at the end of this message.",
      "",
      "The film: " + (about || "work out the story from the transcript, and tell me what you chose"),
      "Target running time: " + target + ".",
      "",
      "Rules:",
      "1. Choose only lines that are in the transcript. Never reword, merge or invent a line.",
      "2. Use the transcript's own times. Never invent one, and change one only as rules 3 and 4 say. If the transcript has no times, stop and tell me.",
      "3. Write every time with four parts, HH:MM:SS:FF. If the transcript gives no frame numbers, write 00 for frames. If it gives fractions of a second, drop them for In and round up to the next whole second for Out." + (first ? " The footage is " + opts.drop + " drop-frame: in the first second of a minute that does not divide by ten, frame numbers below " + first + " do not exist, so write " + first + " in place of any of them." : ""),
      "4. If a line has no end time, use the start of the next line. If there is no next line, leave Out empty.",
      "5. Put the rows in the order they should play in the film, which need not be transcript order.",
      "6. Mark each row keep, maybe or cut. The keep rows together should come close to the target. Maybe is a line that could go in or out. Cut is a strong line you decided against, with the reason in Note.",
      "7. Give the result as CSV in one code block, with this exact first line:",
      "In,Out,Speaker,Line,Note,Mark",
      "Put Speaker, Line and Note in double quotes, and write any double quote inside them twice.",
      "8. After the code block, say how long the keep rows run and point out any join that does not read cleanly.",
      "",
      "Transcript:",
      ""
    ].join("\n");
  }

  return { build: build };
});
