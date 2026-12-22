# Cut clips to the beat in Premiere Pro with AI

Give Cutline the tempo and it puts your clips on the beat in Premiere Pro, one after another, in the order you ask. A real run with 16 clips.

Cutting to music means working out the length of a beat, then trimming and moving every clip to match. With Cutline connected to the Claude desktop app, you can give the tempo and the order and have the clips placed for you.

## The run

On 20 December 2026, on a Mac in Premiere Pro (Beta), we sent this once to a fresh Claude agent told to use only the tools of our test build of Cutline.

```
In Premiere, cut these to the beat, 130 BPM, in rainbow order.
```

The sequence held 16 clips we had rendered ourselves, 15 about 1.3 seconds long and one 2.5 and in no particular order, with a music track already on A1.

**Before.** The start of the timeline: clips of equal length, out of order.

![A Premiere Pro timeline with clips in a mixed order above a music track.](../img/buyer/beat-before.jpg)

**After.** All 16, one to a beat.

![The same timeline with sixteen short clips of equal length, running from red through to pink, ending with the music.](../img/buyer/beat-after.jpg)

The result was 16 clips, one on each beat, 7.4 seconds in all, sorted by colour. Claude looked at frames from the sequence to work out the colours, then trimmed and moved the clips.

## What to tell it

- **The tempo.** Cutline doesn't find the beat for you. Give it the BPM from wherever you got the track.
- **Where the first beat is.** The music in this run started on a beat. If yours doesn't, say where the first one falls, for example `the first beat is at 0:01:12`.
- **The order.** By colour, by name, by the order in a bin, or a list you write yourself.
- **The length.** One beat a clip is fast. Ask for two or four beats a clip for something calmer.

## Check it

Play it with the sound up. A tempo that's slightly wrong drifts further out with each cut, so listen to the last few most carefully. Colour and "best shot" are judgements, so change anything you'd have chosen differently. Undo takes back only one trim or move at a time, so duplicate the sequence first.

## What you need

- A Mac with Premiere Pro.
- The Claude desktop app, signed in to your Claude account. A paid Claude plan is recommended.
- Cutline installed, with its panel open in Premiere Pro (**Window > Extensions > Cutline**).
- Your clips and a music track in a sequence, and the track's tempo.

## Try it on your own music

Trimming and moving clips by asking is part of the ordinary Cutline membership. It's free for 7 days, then $14 a month.

[Start the free trial](https://cutlineai.gumroad.com/l/cutline?wanted=true): free for 7 days, then $14 a month.

## Related

- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
- [Duck the music under the voice](/recipes/duck-music-under-voice-premiere-pro.html)
- [AI editing without losing control](/guides/ai-editing-without-losing-control.html)
