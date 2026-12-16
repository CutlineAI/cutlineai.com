# Can Claude watch a video? What it can see, and how to show it your footage

Claude takes images and documents, not video files. Here's what that means for editors, a tested way to show Claude a clip as a contact sheet, and how Cutline lets Claude look at your timeline and at YouTube videos.

No, not as a video. As of 16 December 2026 Claude reads images and documents, not video files. To show Claude footage, you give it frames (stills or a contact sheet) and, if the words matter, a transcript. Tools that let Claude "watch" a video, ours included, work that way underneath.

We make Cutline, a plugin that connects Claude to Premiere Pro and After Effects, so read this knowing that. The first half of this page needs no plugin at all.

## What Claude takes, from Anthropic's own pages

- **Files you can upload in the Claude app:** documents (PDF, DOCX, CSV, TXT and a few more) and images (JPEG, PNG, GIF and WebP). Video and audio aren't on the list. Source: [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude).
- **Images:** up to 20 in each message on claude.ai. A GIF counts as one picture, because Claude only uses its first frame. Source: [Vision](https://platform.claude.com/docs/en/build-with-claude/vision).
- **Video files:** a public request for Claude to take video directly was [closed as "not planned"](https://github.com/anthropics/claude-code/issues/32130) in March 2026. That was in the Claude Code tracker and isn't a statement about the future, but there's no video upload today.

So the question to ask isn't "can Claude watch this?" but "which frames and which words does Claude need to answer my question?"

## Show Claude a clip with a contact sheet (no plugin)

One image with many frames on it is the cheapest way to let Claude see a whole clip. If you have [ffmpeg](https://ffmpeg.org/) installed, this makes one from any video:

`ffmpeg -i clip.mp4 -vf "fps=1/5,scale=480:-1,tile=4x3" -frames:v 1 sheet.jpg`

That takes a frame every 5 seconds, shrinks each to 480 pixels wide and lays 12 of them out in a 4 by 3 grid, reading left to right. We ran it on a 60-second 1080p test clip: it made one 1920 by 810 image with all 12 frames, one every 5 seconds from the start.

- **Longer clips:** raise the gap (`fps=1/30` is one frame every 30 seconds) or make several sheets.
- **Tell Claude the gap.** The frames don't carry timecode, so say "one frame every 5 seconds, starting at 0" in your message.
- **Small details** such as on-screen text need bigger frames. Export those few frames as full-size stills instead.

For what's said, paste a transcript. Premiere Pro can export one from its Text panel.

## What a contact sheet can't tell Claude

What Claude misses when it looks at frames instead of video:

- **Motion between frames.** A camera move, a flash frame or a jump cut that falls between two frames isn't there.
- **Sound.** Frames carry no audio. Timing, music and pauses only reach Claude as a transcript or as numbers.
- **What's in your timeline.** A frame pulled from the media file doesn't show the titles, effects or grade you've added on top in Premiere Pro.

Ask Claude things a set of stills can answer: what's in each shot, framing, continuity, on-screen text, how long shots last on average.

## Let Claude look for itself, with Cutline

Making sheets by hand gets old fast. With Cutline, Claude takes the frames itself while you edit:

- **See a frame.** Claude grabs the frame at the playhead, or any time you name, from your open Premiere Pro sequence or After Effects comp, with everything on it.
- **Contact sheet of a sequence.** One image of 16 frames across your sequence (4 to 48 if you ask), each labelled with its timecode and clip. By default the frames come from the media, which is quick but leaves out titles, effects and grades. Ask for it rendered from the program and Premiere shows everything, more slowly.
- **Watch a YouTube video.** Paste a link and Claude gets contact sheets with each frame's time, plus what's said during each one. It can also find every shot change and give you the cut times and average shot length, which is handy for studying the pacing of a reference edit. Nothing is saved to your Mac.
- **Read a YouTube video.** Title, chapters and the full transcript with timestamps, from the creator's captions or YouTube's automatic ones.

You could type, for example:

`Watch this YouTube video and list every cut with its time. What's the average shot length?`

`Make a contact sheet of this sequence and tell me where the framing jumps between shots.`

The same limits apply: Claude is still looking at frames, not playing the video, so it can miss something that happens between two of them.

Cutline is Mac only, works with the Claude desktop app and needs a paid Claude plan. [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html) covers setup.

## Questions people ask

### Can I upload an MP4 or MOV to Claude?

No. As of 16 December 2026 Anthropic's upload page lists documents and images only. Send frames and a transcript instead.

### Can Claude watch a YouTube link?

Claude can't play a video. With Cutline, it reads the video's transcript and looks at frames from it, with their times, without saving a copy on your Mac.

### Can Claude hear the audio in my clip?

Not directly. Give it a transcript. In Premiere Pro, Cutline can also find silences and report them as times, so Claude can work with pauses without hearing them.

### How many frames should I send?

As few as answer the question. One sheet of 12 to 16 frames is enough for "what's in this clip?". Use more sheets, or full-size stills, when you need detail.

## Related guides

- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
- [How to use Claude in After Effects](/guides/after-effects-with-claude.html)
- [What MCP means for video editors](/guides/mcp-for-video-editors.html)

If something here is wrong or out of date, tell us at [hello@cutlineai.com](mailto:hello@cutlineai.com).
