# Check every cut for clipped words in Premiere Pro with Claude

Ask Claude to listen to both sides of every audio cut in your open Premiere Pro sequence and put a red marker on the ones that clip a word.

After a rough cut, or after taking the pauses out, some edits land a few frames too tight and shave the start or end off a word. Finding them means playing through every join. With Cutline connected, you ask for the check and only listen to the ones it marks.

## What you need

- A Mac.
- Premiere Pro, with your sequence open and the dialogue on its own track.
- The Claude desktop app, signed in to your Claude account. A paid plan is best.
- Cutline installed and up to date, with the Cutline panel open in Premiere Pro (**Window > Extensions > Cutline**). The [setup guide](/guides/edit-premiere-pro-with-claude.html) shows how.

## The prompt

Paste this into Claude. Change A1 to your dialogue track.

```
Check every cut on A1 for clipped words and sudden level jumps. Put a marker on the ones I should listen to.
```

## What happens

1. Cutline finds every place on A1 where one clip ends and the next one starts.
2. It listens to a fraction of a second on both sides of each join, in the original media.
3. It puts a red marker where sound runs right up to the cut, or where the level jumps by 8 dB or more.
4. Claude lists the marked cuts with their timecodes and what it heard at each one.

Your clips are not moved, trimmed or changed. Markers are the only thing added.

## Check it

- Step through the red markers in Premiere Pro and listen to each one. A marker means "listen here", not "this is wrong".
- Some will be fine. Music, room noise or a deliberate hard cut can all run right up to an edit.
- It measures sound level. It does not know what was said, so it won't catch a cut that is clean but changes the meaning.
- It listens to the media files, so volume changes you made in Premiere Pro are not heard.
- To fix one, ask for it by timecode. For example: "Roll the cut at 00:00:06:05 three frames later."

## Undo it

The markers are ordinary sequence markers. Delete them by hand, or tell Claude to remove the "Check cut" markers when you have been through them.


## Related

- [Remove the pauses from a talking head in Premiere Pro with Claude](/recipes/remove-pauses-from-talking-head-premiere-pro.html)
- [Cut the pauses, punch in and make a vertical in Premiere Pro with Claude](/recipes/cut-pauses-and-make-vertical-premiere-pro.html)
- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
