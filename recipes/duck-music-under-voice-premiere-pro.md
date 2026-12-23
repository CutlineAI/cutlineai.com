# Duck the music under the voice in Premiere Pro with Claude

Ask Claude to bring the music down under the dialogue in your open Premiere Pro sequence, without drawing volume keyframes by hand.

Ducking means the music drops when someone speaks and comes back when they stop. In Premiere Pro that is a lot of volume keyframes. With Cutline connected, you say which track is the music, which is the dialogue and how far to drop it.

## What you need

- A Mac.
- Premiere Pro, with your sequence open and the music and dialogue on separate audio tracks.
- The Claude desktop app, signed in to your Claude account. A paid plan is best.
- Cutline installed, with the Cutline panel open in Premiere Pro (**Window > Extensions > Cutline**). The [setup guide](/guides/edit-premiere-pro-with-claude.html) shows how.

## The prompt

Paste this into Claude. Change A3 to your music track, A1 to your dialogue track and 12 dB to taste.

```
Duck the music on A3 by 12 dB under the dialogue on A1.
```

## What happens

1. Cutline finds the dialogue on A1.
2. It lowers the music on A3 by 12 dB under that dialogue.
3. Claude tells you what it changed.

## Check it

- Play the sequence and listen. Does the music sit where you want it under the voice, and does it come back up in a way you like?
- Ask for a different amount if 12 dB is too much or too little. For example: "Make that 9 dB instead."
- Say which tracks you mean. If Claude is unsure which is music, it should ask.
- Ducking sets the level. It does not mix your whole sequence, so check the overall balance as well.

## Undo it

The level changes are ordinary volume changes on your music clips. **Undo last change** can't take them back in Premiere Pro. To set them back, tell your AI the level you want, or change it by hand. If it matters, save your project or duplicate the sequence before you start.


## Related

- [Remove the pauses from a talking head in Premiere Pro with Claude](/recipes/remove-pauses-from-talking-head-premiere-pro.html)
- [Cut the pauses, punch in and make a vertical in Premiere Pro with Claude](/recipes/cut-pauses-and-make-vertical-premiere-pro.html)
- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
