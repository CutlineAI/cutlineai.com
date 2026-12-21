# Remove the pauses from a talking head in Premiere Pro with Claude

Type one sentence in Claude and Cutline takes the pauses out of a talking head or podcast section in your open Premiere Pro sequence, then closes the gaps.

This is the dull part of cutting a talking head or a podcast: finding every long pause and taking it out. With Cutline connected, you type one sentence in Claude and the pauses come out of your own sequence.

It removes silences. It does not remove ums or other filler words.

## What you need

- A Mac.
- Premiere Pro, with your talking head or podcast sequence open.
- The Claude desktop app, signed in to your Claude account. A paid plan is best.
- Cutline installed, with the Cutline panel open in Premiere Pro (**Window > Extensions > Cutline**). The [setup guide](/guides/edit-premiere-pro-with-claude.html) shows how.

## The prompt

Paste this into Claude. Change A1 to the track your voice is on.

```
Remove every pause longer than 0.4 seconds on A1 in this sequence and close the gaps.
```

Want a little breathing room left at each cut? Use this version instead.

```
Remove every pause longer than 0.4 seconds on A1 and close the gaps, leaving 0.1 seconds either side of each cut.
```

## What happens

1. Cutline finds every silence on A1 that is longer than 0.4 seconds.
2. Before a big batch edit, it makes a backup copy of your sequence and tells you its name.
3. It takes each pause out and closes the gap.
4. Claude tells you how many pauses came out and how long the sequence is now.

## Check it

- Play a few of the joins. Listen for any that feel too tight, and try the 0.1 second version if so.
- Look at your other tracks. If a track might now be out of sync, Cutline says so in its report.
- Only silences go. Ums, "you know" and repeated words stay in, and a pause that is part of the delivery can go too. That is your call to review.
- On a very long timeline, do a 5 to 10 minute section at a time. Finding silences is quick. Removing them takes longer when there are many cuts.

## Undo it

The cuts are normal, editable cuts in your timeline. One undo takes the whole change back: click **Undo last change** in the Cutline panel, or ask Claude to undo it.


## Related

- [Check every cut for clipped words](/recipes/check-cuts-for-clipped-words-premiere-pro.html)
- [Cut the pauses, punch in and make a vertical, all in one message](/recipes/cut-pauses-and-make-vertical-premiere-pro.html)
- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
- [AI editing without losing control](/guides/ai-editing-without-losing-control.html)
