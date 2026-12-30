# Timecode calculator for editors

Add and subtract timecodes, and convert between frame rates, including 23.976 and 29.97 and 59.94 drop-frame. Free, and it runs in your browser.

## How to add up timecodes

Timecode is not a decimal number, so you can't add it column by column. Turn each timecode into a frame count, add the counts, then turn the total back into timecode. The calculator above does that for you.

At 25 fps, 00:00:20:15 plus 00:00:10:20 is 515 frames plus 270 frames. That is 785 frames, which is 31 seconds and 10 frames, or 00:00:31:10.

A duration works the same way. Type it like a timecode, then add it to a start time or take it away.

## What drop-frame is, and when it matters

29.97 fps video really runs at 30000/1001 frames a second. Plain timecode counts 30 frames to every second, so the count runs slow against the clock. It falls behind by 3.6 seconds an hour.

Drop-frame fixes the count by skipping two frame numbers at the start of every minute, except every tenth minute. No picture is lost, only numbers. After 00:00:59;29 comes 00:01:00;02. At 59.94 fps it skips four numbers.

It matters when a running time has to be true to the clock, most often in broadcast, where a programme must fill an exact slot. A semicolon before the frames marks drop-frame, and a colon marks non-drop. Don't mix them up, because the same frame has a different timecode in each.

## Why 23.976 timecode drifts from the clock

23.976 fps is 24000/1001, the film rate slowed down by 0.1 per cent. Timecode still counts 24 frames to the second, and 23.976 is normally counted without drop-frame, so nothing corrects the gap.

One hour of timecode is 86,400 frames. At 23.976 fps those frames take 1 hour and 3.6 seconds to play. A programme whose duration reads 01:00:00:00 runs 3.6 seconds longer than an hour on the clock. The same is true of 29.97 non-drop. The real time line in the results shows it.

## Two ways to convert between frame rates

Same frame count keeps every frame and reads them at the new rate. If the new rate runs faster or slower, so does the picture, and the real time changes. 01:00:00:00 at 24 fps becomes 00:57:36:00 at 25 fps.

Same real time keeps the length in seconds. The frame count changes, rounded to the nearest whole frame, so the timecode changes too.

Cutline lets Claude edit in Premiere Pro and After Effects. https://cutlineai.com/
