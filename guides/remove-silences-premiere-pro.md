# Remove silences in Premiere Pro by typing one sentence

Ask for the silences to come out, and Cutline cuts the pauses from your open Premiere Pro timeline and closes the gaps. A real run, before and after.

You can take the silences out of a Premiere Pro timeline by asking for it. With Cutline connected to the Claude desktop app, you type one sentence and the cuts are made in the sequence you have open. Here is one run.

## The run

On 22 December 2026, on a Mac in Premiere Pro (Beta), we sent this to a fresh Claude agent told to use only Cutline's tools.

```
Take out the silences in this timeline
```

The sequence was one clip, 21.9 seconds long. It's a test clip we made ourselves: bursts of sound with real silent pauses between them, not a person talking.

**Before.** One clip, with the silent stretches visible in the waveform on A1.

![A Premiere Pro timeline with one long clip on V1 and A1. The waveform has five silent stretches.](../img/buyer/silences-before.jpg)

**After.** Six pieces, closed up.

![The same timeline cut into six short pieces, with the silences gone and no gaps between them.](../img/buyer/silences-after.jpg)

Cutline found 5 silences, 9.9 seconds in all, took them out and closed the gaps. The sequence went from 21.9 seconds to 12. It counted any quiet stretch of half a second or more, and left 0.1 seconds either side of the sound. It kept a backup copy of the sequence first. Afterwards it listened to the 5 joins and flagged none of them.

## Say what should happen to the pauses

Taking them out is one choice. You can ask for any of these instead.

| What you type | What happens |
| --- | --- |
| `Find the silences on A1 and remove them.` | The pauses come out and the gaps close. |
| `Lift the silences on A1 but leave the gaps.` | The pauses come out and nothing after them moves. |
| `Switch off the silent parts on A1 instead of deleting them.` | Each pause is cut at both ends and disabled, so you can switch any of them back on. |
| `Mark every pause longer than a second. Don't cut anything.` | A marker goes on each long pause and the edit stays as it was. |

## Settings you can ask for

- **How long a pause has to be.** Half a second unless you say otherwise.
- **How much to keep around the words.** 0.1 seconds each side unless you say otherwise.
- **How quiet counts.** Cutline sets a level for each file by itself. In a noisy room you can give it a level in dB.
- **Which tracks it listens to.** With two microphones, a stretch counts as silent only when every track it listens to is quiet.

## What it doesn't do

- Ums, repeated words and false starts stay in. It listens for quiet, not for words.
- Some pauses are part of the delivery. Play the result back before you move on.
- If you have music or b-roll on other tracks, play those stretches too. Cutline warns you when a track may be out of sync.

## What you need

- A Mac with Premiere Pro.
- The Claude desktop app, signed in to your Claude account. A paid Claude plan is recommended.
- Cutline installed, with its panel open in Premiere Pro (**Window > Extensions > Cutline**).

To take a change back, type "undo that" or click **Undo last change** in the panel.

## Try it on your own timeline

Removing silences by asking is part of the ordinary Cutline membership. It's free for 7 days, then $14 a month.

[Start the free trial](https://cutlineai.gumroad.com/l/cutline?wanted=true): free for 7 days, then $14 a month.

## Related

- [Remove the pauses from a talking head: the ready-made prompt](/recipes/remove-pauses-from-talking-head-premiere-pro.html)
- [Check every cut for clipped words](/recipes/check-cuts-for-clipped-words-premiere-pro.html)
- [Close all the gaps in a Premiere Pro timeline](/guides/close-gaps-premiere-pro.html)
- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
