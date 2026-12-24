# How to edit in Premiere Pro with ChatGPT

Connect the ChatGPT desktop app to Premiere Pro on a Mac with Cutline, what we asked it to do, and the three words to start your request with.

You can type an edit into the ChatGPT desktop app and have it happen in your Premiere Pro timeline. This guide uses Cutline, a plugin we make that gives ChatGPT a way into your project. It works on a Mac, in the ChatGPT desktop app. The ChatGPT website and phone app can't reach it.

## What you need

- A Mac with Premiere Pro or After Effects
- The ChatGPT desktop app
- Cutline, already set up in the Claude desktop app (it has a [7-day free trial](/#prices), and after that it's a paid membership)

## Connect it

In Premiere Pro, open **Window > Extensions > Cutline**. In the panel's **Settings**, click **Connect ChatGPT**, then quit ChatGPT fully and open it again. Keep the panel open while you work.

If you had Cutline before ChatGPT support arrived, update first: in the panel's **Settings** click **Check for updates**, quit Claude and open it again, then click **Reload panel**. The [ChatGPT help page](/help/chatgpt.html) has each step, including what to do if you don't see a ChatGPT row.

## Start with "Use Cutline"

Begin your request with "Use Cutline to". In our tests, two requests without those words went another way: ChatGPT tried to work the screen itself, and the edit didn't happen. The same requests starting "Use Cutline" worked.

## What we asked it to do

We tested this on 22 December 2026 on a Mac, in Premiere Pro (Beta), with a 26-second sequence in a throwaway project.

| What we typed | What happened |
| --- | --- |
| Use Cutline. What sequence is open in Premiere, and how long is it? | The right name and length |
| Use Cutline to cut out 5 seconds to 8 seconds of the open sequence and close the gap. | 26 seconds became 23 |
| Undo that. (in the same chat) | Back to 26 seconds |
| Use Cutline to add a red marker at the playhead called check audio. (in the same chat) | The marker appeared |
| What have I got selected? (in the same chat) | It named the clip and its track |

ChatGPT asked for permission once, just before the cut. Read what it asks before you allow it.

In After Effects (Beta), asking about the open comp, adding a marker and undoing it also worked, run through ChatGPT's engine rather than typed into its window.

## Before you use it on a real job

- **Check the edit.** Play it back, as you would with any cut you didn't make by hand.
- **Undo by asking.** Type "undo that" and Cutline takes back its last cut, trim, move or marker. In Premiere Pro it can't take back settings such as volume or colour, and says so.
- **Know what's sent.** What you type, and what Cutline reports back, such as sequence and clip names, file paths and, when it needs to see the picture, stills of frames, goes to OpenAI, which runs ChatGPT. For confidential footage, see [what to check before using AI on client work](/guides/ai-client-footage-nda.html).
- **Expect ChatGPT's limits.** How much you can do depends on your ChatGPT plan's limits.

Prefer Claude? The same panel works with both. See [how to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html).
