# Claude usage limits for video editors: what uses them up, and how to make them last

Claude's paid plans have a five-hour limit and a weekly one. Here's what video editing spends them on, with numbers we measured, and how to get more editing out of the plan you have.

When Claude stops you in the middle of an edit, you've usually reached one of two limits: one that resets every five hours, or one that resets once a week. In video editing, three things use them up fastest: reading long timelines, looking at full-size frames, and staying in one very long chat. You can change all three without paying for a bigger plan.

We make Cutline, a plugin that lets Claude edit in Premiere Pro and After Effects, so read this knowing that. It runs on your own Claude plan, so your limits are our problem too. The first two sections apply whatever tool you use.

## The limits, from Anthropic's own pages

Checked on 17 December 2026.

| Plan | Price in the US | Usage |
| --- | --- | --- |
| **Pro** | $20 a month, or $200 for a year | More than the free plan, with a five-hour limit and a weekly limit |
| **Max** | $100 a month | 5 times Pro, every five hours and every week |
| **Ultra** | $200 a month | 10 times Pro every week |

Sources: [Claude pricing](https://claude.com/pricing), [What is the Max plan?](https://support.claude.com/en/articles/11049741-what-is-the-max-plan) and [How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

- **The five-hour limit** starts with your first message and resets in full five hours later.
- **The weekly limit** resets at a fixed day and time that belongs to your account.
- **Everything counts together.** Claude on the web, the desktop app and Claude Code share the same limits. A morning of writing in Claude leaves less for the afternoon's edit.
- **Anthropic doesn't publish a number of messages or edits.** How far a plan goes depends on the model, the effort level, the length of the chat and what Claude has to read.

To see where you are, open **Settings > Usage** in Claude. It shows how much of the current session and the week you've used, and when each one resets.

## Hit a limit in the middle of a job?

1. Open **Settings > Usage** and see which limit it is. If it's the five-hour one, the reset may be minutes away.
2. Carry on by hand. Edits Claude has already made in Premiere Pro are ordinary cuts and keyframes, and they stay where they are.
3. If it can't wait, you can turn on **usage credits** on the same page. Claude then carries on at pay-as-you-go prices, on top of your plan. Set a monthly spending limit first. Credits you buy generally can't be refunded. Anthropic explains them in [Manage usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans).

## What an edit makes Claude read

Claude's usage is counted in tokens, which are small pieces of text or picture. These are the three big ones in an edit.

### Long timelines

To work on a timeline, Claude reads it as a list: each clip's name, track, start, end and source times. We measured how long that list gets in Cutline, using a simulated ten-minute interview with one picture track and one sound track.

| Cuts in the ten minutes | The whole timeline | One minute of it | One minute, V1 only |
| --- | --- | --- | --- |
| 50 | 21,000 characters | 2,600 | 1,300 |
| 150 | 63,000 characters | 6,700 | 3,400 |
| 400 | 170,000 characters | 17,500 | 8,800 |

So asking about one minute instead of all ten cuts the reading by about nine tenths. Real projects have more tracks and longer clip names, so expect bigger numbers with the same pattern. Cutline stops a single reading at 180,000 characters and tells Claude to ask for a shorter range.

### Full-size frames

Pictures are counted by size. Anthropic's [vision page](https://platform.claude.com/docs/en/build-with-claude/vision) gives 2,691 tokens for one 1920 by 1080 image on its recent models.

A Cutline contact sheet puts 16 labelled frames of a 16:9 sequence into one picture of 1292 by 732 pixels. By Anthropic's formula that's 1,269 tokens. **Sixteen small frames cost less than half of one full-size frame.** Use a sheet to find the shot, then look at one full frame if the detail matters.

### Long chats

Claude keeps the earlier part of the chat in view as you go, so a chat that has already read three timelines is carrying all of them. Anthropic says the length of the conversation counts towards your usage, and suggests a new chat when you're getting close to a limit.

## Eight ways to make a plan last

1. **Name the range and the tracks.** `Between 2:00 and 3:00 on V1, which clips are shorter than a second?` reads far less than "look at my timeline".
2. **Put the whole job in one message.** `Take out every pause over 0.8 seconds on A1, then duck the music on A3 by 12 dB under the voice.` Anthropic gives the same advice: group related tasks together.
3. **Start a new chat for each job.** Claude can read the open timeline again, so you don't need the old chat to carry on. Say what's been done in a line.
4. **Ask for a contact sheet before full frames.** `Make a contact sheet of this sequence.`
5. **Choose a lower effort level for routine work.** It's in the model menu next to the send button. Closing gaps doesn't need deep thinking. Put it back up for structure and story questions. [How to change it](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings).
6. **Switch off connectors you aren't using.** Anthropic calls tools and connectors "token-intensive". That includes Cutline: turn it off in chats that have nothing to do with editing. If you have a lot of connectors, set **Tool access** to **On demand** in the **+** menu under **Connectors**.
7. **Let your Mac do the listening.** When Cutline looks for silences, the audio is measured on your Mac and Claude only gets the list of times. Finding the pauses by pasting in a long transcript makes Claude read every word.
8. **Use the keyboard for small things.** One cut, one trim or one nudge is quicker by hand and costs nothing. In Cutline, the **Undo last change** button in the panel doesn't use Claude either.

## Which plan do you need?

Start with Pro. If you use Claude for a few repetitive jobs on each edit, it may be all you need, and two weeks of **Settings > Usage** will tell you more than any guide.

Think about Max when you reach the weekly limit most weeks and you've already tried the list above. If you only run out in one busy week a month, usage credits with a spending limit may cost less than five times the plan.

Cutline's price doesn't include any Claude usage. It runs on your own Claude plan (a paid one is best), it's Mac only, and it can't raise your Claude limits.

## Questions people ask

### Why does Claude run out faster when I edit than when I write?

Because each request makes it read more. A written question is a few hundred characters. The timeline in our test was between 21,000 and 170,000.

### Does Claude use my limit while Premiere Pro exports?

The export itself runs in Premiere Pro or Media Encoder on your Mac. Claude uses your limit when it reads, thinks or replies, for example if you ask it to check on the export.

### Does a longer video use more?

Not by itself. A one-hour interview with six cuts is a short list. A two-minute trailer with 200 cuts on eight tracks is a long one. The number of clips matters, not the running time.

### Will I lose my edit if I hit the limit?

No. Changes already made are in your project like any other edit. Save as you normally would. If Claude stopped partway through a list of jobs, check which ones are done before you ask again.

## Related guides

- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
- [Can Claude watch a video?](/guides/can-claude-watch-video.html)
- [What MCP means for video editors](/guides/mcp-for-video-editors.html)

Plans and prices change. If something here is wrong or out of date, tell us at [hello@cutlineai.com](mailto:hello@cutlineai.com).
