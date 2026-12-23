# Cut the pauses, punch in and make a vertical in Premiere Pro with Claude

One message in Claude cuts the pauses, punches in on every other clip, makes a 9:16 vertical copy of your Premiere Pro sequence and exports it.

This is a whole short-form job in one message: tighten a talking head, hide the jump cuts with punch-ins, then make a vertical version and export it. Cutline works through the steps in order in your open sequence.

## What you need

- A Mac.
- Premiere Pro, with your talking head sequence open.
- The Claude desktop app, signed in to your Claude account. A paid plan is best.
- Adobe Media Encoder, because the export goes through it.
- Cutline installed, with the Cutline panel open in Premiere Pro (**Window > Extensions > Cutline**). The [setup guide](/guides/edit-premiere-pro-with-claude.html) shows how.

## The prompt

Paste this into Claude. Change A1, V1, the 115% and the file name to suit your sequence.

```
Remove every pause longer than 0.4 seconds on A1 and close the gaps, leaving 0.1 seconds either side of each cut. Then punch in to 115% on every other clip on V1 so the jump cuts don't jump. Then make a 9:16 vertical version, and export the vertical as an H.264 1080 by 1920 file called vertical on the Desktop. Tell me what you did.
```

## What happens

1. Cutline removes every pause longer than 0.4 seconds on A1 and closes the gaps, leaving 0.1 seconds either side of each cut.
2. It scales every other clip on V1 to 115%, so each cut gets a slight punch-in.
3. It makes a 9:16 copy of the sequence with Premiere's own Auto Reframe. Your original stays as it was.
4. It exports the vertical copy as an H.264 1080 by 1920 file with the name you gave, using Media Encoder.
5. Claude tells you what it did.

## Check it

- Play the horizontal sequence first. Check the pauses are gone and the punch-ins look even.
- Open the vertical copy and scrub through it. Auto Reframe decides where to point the frame, so check that your subject stays in shot.
- Auto Reframe is Premiere's own feature. It blocks Premiere while it runs, and it can take a while on a long sequence.
- The export goes through Media Encoder, so it finishes there. Check the file on the Desktop before you send it anywhere.
- Only silences go. Ums and other filler words stay in.

## Undo it

The cuts and punch-ins are normal, editable clips and settings in your timeline. Before it takes the pauses out, Cutline saves a copy of your sequence in a backups bin, so to get back to how you started, open that copy. **Undo last change** can't take back the punch-ins: to remove them and keep the cuts, set Scale back to 100% by hand, or tell your AI to. The vertical copy is a separate sequence, and an export file is a file on your disk, so delete those yourself if you don't want them.


## Related

- [Remove the pauses from a talking head in Premiere Pro with Claude](/recipes/remove-pauses-from-talking-head-premiere-pro.html)
- [Duck the music under the voice in Premiere Pro with Claude](/recipes/duck-music-under-voice-premiere-pro.html)
- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
