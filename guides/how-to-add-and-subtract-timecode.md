# How to add and subtract timecode (and what drop-frame changes)

Timecode isn't ordinary arithmetic. Here's how to add, subtract and convert it by hand, why 29.97 drop-frame skips numbers, and how to check your answer. A free calculator does the same sums.

To add or subtract timecode, turn each value into a number of frames, do the sum on the frames, then turn the answer back into hours, minutes, seconds and frames. That works at any frame rate. The only rate that needs extra care is drop-frame, covered below.

This page teaches the method, so you can check any answer yourself. At the end there's a free calculator that does the same sums in your browser.

## Why you can't add timecode like numbers

Timecode looks like a clock, but it's four counters with different limits. Frames roll over at the frame rate, seconds and minutes at 60, and timecode itself starts again after 23 hours, 59 minutes and 59 seconds. Add 00:00:48:10 to 00:01:12:18 digit by digit and you get 00:01:60:28, which isn't a time.

## Adding, step by step

Work at 24 fps, so 24 frames make a second.

1. Turn the first value into frames. 00:01:12:18 is 72 seconds and 18 frames: 72 × 24 + 18 = 1,746 frames.
2. Turn the second into frames. 00:00:48:10 is 48 × 24 + 10 = 1,162 frames.
3. Add them: 1,746 + 1,162 = 2,908 frames.
4. Turn the total back. 2,908 ÷ 24 is 121 with 4 left over. That's 121 seconds and 4 frames, and 121 seconds is 2 minutes and 1 second.

The answer is 00:02:01:04.

## Subtracting to get a duration

The same method gives you the length of a shot. Take the in point from the out point, as frames.

At 25 fps, a shot goes in at 00:03:10:12 and out at 00:04:02:20.

- In: (3 × 60 + 10) × 25 + 12 = 4,762 frames
- Out: (4 × 60 + 2) × 25 + 20 = 6,070 frames
- Difference: 1,308 frames, which is 52 seconds and 8 frames

The shot is 00:00:52:08 long. Whether the last frame counts depends on the tool. Adobe says that in Premiere Pro, the same timecode for In and Out gives a clip one frame long, so Premiere counts both ends ([Adobe: Enter timecode](https://helpx.adobe.com/premiere/desktop/organize-media/apply-labeling/enter-timecode.html)). Subtracting gives the gap between the two points, which is one frame less. Know which one you need before you quote a length to a client.

## Typing timecode faster

Adobe's page also lists shortcuts for Premiere Pro. You can type periods in place of colons, or type the digits with no punctuation, and Premiere reads them as hours, minutes, seconds and frames. To move by a number of frames, type a plus or minus sign and the number. Our calculator takes `1.2.3.4`, `01020304` and `+100`, which it counts as 100 frames. If the frames part is too high, such as 50 at 25 fps, it asks you to fix it rather than carrying it over.

## What drop-frame changes

The 29.97 rate is not 30. A timecode that counts 30 frames to the "second" falls behind the clock. One hour of 29.97 non-drop timecode runs 3.6 seconds longer than an hour on the wall clock ([Wikipedia: SMPTE timecode](https://en.wikipedia.org/wiki/SMPTE_timecode)).

Drop-frame fixes the numbers, not the picture. At the start of every minute it skips frame numbers 0 and 1, except in minutes divisible by ten. No frames are removed. After 00:00:59;29 the next frame is 00:01:00;02.

Check the maths: 54 of the 60 minutes in an hour skip two numbers, so 108 numbers go in an hour. At 30 numbers a second, that's 3.6 seconds, which is the gap it closes.

Three things follow when you calculate by hand.

- **Take away the skipped numbers.** Count as if the rate were 30, then subtract 2 for every minute that skipped. For 00:10:00;00 that's 600 seconds × 30 = 18,000, less 2 for each of 9 minutes (the tenth skips nothing), so 17,982 frames. At 59.94, count at 60 and subtract 4. Add or subtract frame numbers worked out this way, never the plain ones.
- **Put them back on the way out.** To turn a 29.97 frame count into timecode, add 18 for every full ten minutes, which is 17,982 frames. In what's left over, the first minute holds 1,800 frames and each later one 1,798, so add 2 for every new minute you've reached after the first. Then count at 30. So 1,800 frames becomes 1,802, which reads 00:01:00;02. At 59.94 the figures are 35,964, 36, 3,600, 3,596 and 4.
- **Look at the separator.** Drop-frame is written with a semicolon before the frames, or sometimes a period, as in 00:01:00;02. Non-drop uses a colon ([Wikipedia](https://en.wikipedia.org/wiki/SMPTE_timecode)). A semicolon on a 25 fps timecode is a mistake, because drop-frame only exists at rates such as 29.97 and 59.94.

## Converting between frame rates

There are two different questions, and people mix them up.

**Same frames.** Keep every frame and play them at the new rate. Ten minutes at 24 fps is 14,400 frames. At 25 fps those frames last 576 seconds, so the clip is now 00:09:36:00. The picture runs a little fast, which is what happens when 24 fps film is played at 25.

**Same real time.** Keep the length in seconds and work out how many frames fit. 00:00:10:20 at 25 fps is 270 frames, or 10.8 seconds. At 24 fps, 10.8 seconds is 259.2 frames. You can't have a fifth of a frame, so you round to 259, which is 00:00:10:19. Because of the rounding, this method can be up to half a frame out.

## Check your answer

- Convert the answer back to frames and see if it matches the frames you added.
- Work out the real time. Divide the frame count by the exact rate, which is 24000/1001 at 23.976, 30000/1001 at 29.97 and 60000/1001 at 59.94. A programme with a slot to fill needs this, not the timecode.
- Say which rate you used when you pass a number to someone else.

## A calculator for it

We built a free [timecode calculator](/tools/timecode-calculator.html). It adds and subtracts any number of rows at one frame rate, converts between 23.976, 24, 25, 29.97, 30, 50, 59.94 and 60 fps, and gives both drop-frame and non-drop where they exist. It shows both conversion methods side by side, with the real-time length. It runs in your browser, what you type into it stays there, and you don't need to sign up to use it.

We also make [Cutline](/index.html), which lets Claude edit in Premiere Pro and After Effects when you type what you want.
