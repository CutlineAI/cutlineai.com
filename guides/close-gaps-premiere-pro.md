# How to close all the gaps in a Premiere Pro timeline

Close the gaps across a Premiere Pro sequence by typing one sentence, with picture and sound kept together. A real run on ten clips, before and after.

For one gap, click it and press Delete. When a sequence is full of them, after pulling selects or cutting out bad takes, you can ask for them all to be closed at once. This guide uses Cutline, a plugin we make that lets the Claude desktop app work in your open Premiere Pro project.

## The run

On 22 December 2026, on a Mac in Premiere Pro (Beta), we sent this to a fresh Claude agent told to use only Cutline's tools.

```
Close all the gaps and tighten this up
```

The sequence had 10 clips on V1 with 9 gaps between them, and no sound. The clips are our own renders.

**Before.**

![A Premiere Pro timeline with ten short clips on V1, each separated by a gap.](../img/buyer/gaps-before.jpg)

**After.**

![The same ten clips butted together at the start of the timeline.](../img/buyer/gaps-after.jpg)

All 9 gaps closed, and the sequence went from 22 seconds to 13.3. The ten clips stayed in the same order. None was trimmed: Claude said that how long each shot holds is for the editor to decide, and offered to shorten them if asked. Cutline kept a backup copy of the sequence in the project before it moved anything.

## Picture and sound stay together

Unless you say otherwise, Cutline only closes a gap where every track is empty. That way your dialogue, music and b-roll don't slide against each other. It also says where it left a gap on a single track, and why.

You can be more exact.

| What you type | What happens |
| --- | --- |
| `Close all the gaps, keeping picture and sound in sync.` | Closes the gaps that run across every track. |
| `List the gaps in this sequence. Don't move anything.` | Tells you where they are, with timecodes. |
| `Close the gaps between 1:00 and 2:00 only.` | Leaves the rest of the sequence alone. |
| `Close the gaps on each track separately.` | Closes every track on its own. Check sync afterwards. |
| `Close the gaps but leave any shorter than half a second.` | Keeps your short breaths between shots. |

## Check it

- Play the joins. A gap that was there on purpose, such as a beat before a title, goes too unless you say.
- The gap before the first clip is closed as well.
- To take it back, type "undo that" or click **Undo last change** in the Cutline panel.

## What you need

- A Mac with Premiere Pro.
- The Claude desktop app, signed in to your Claude account. A paid Claude plan is recommended.
- Cutline installed, with its panel open in Premiere Pro (**Window > Extensions > Cutline**).

## Try it on your own timeline

Closing gaps is part of the ordinary Cutline membership. It's free for 7 days, then $14 a month.

[Start the free trial](https://cutlineai.gumroad.com/l/cutline?wanted=true): free for 7 days, then $14 a month.

## Related

- [Remove silences in Premiere Pro](/guides/remove-silences-premiere-pro.html)
- [Organise a messy Project panel](/guides/organise-premiere-pro-project-panel.html)
- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
