# Adobe MCP for Premiere Pro and After Effects: what's out and what works today

Adobe has previewed a local MCP link for Premiere Pro and After Effects, with a private beta due in early 2027. Here's what Adobe has confirmed, what it hasn't, where to sign up for news, what to test first and what you can use now.

You can't install Adobe's local MCP link for Premiere Pro and After Effects yet. Adobe previewed it on 10 November 2026 and says a private beta will open in early 2027. Until then, letting Claude edit the project you have open takes a plugin from someone else. We make one of those, Cutline, so read this knowing that. We checked every Adobe page linked here again on 21 December 2026.

MCP, the Model Context Protocol, is the standard that lets an AI app such as Claude use other software. [What MCP means for video editors](/guides/mcp-for-video-editors.html) explains it in plain words.

## What Adobe has confirmed

Adobe announced it at its MAX conference, in [a press release](https://news.adobe.com/news/2026/11/adobe-transforms-creative-cloud-tools) and [a blog post](https://blog.adobe.com/en/publish/2026/11/10/explore-new-ways-create-across-creative-cloud-adobe-firefly-while-advancing-craft-precision-choice-control).

- It covers Photoshop, Illustrator, Premiere and After Effects.
- It runs on your own computer and works in your native project files.
- Layers, vectors, bins and sequences stay editable, and you can step in by hand at any point.
- The private beta is due in early 2027.
- The AI app can use its other connections in the same job. Adobe's examples are Google Drive and Slack.

**To hear when it opens,** use Adobe's [sign-up form for updates](https://survey.adobe.com/jfe/form/SV_e9ch9LUoFApKrum), linked from the blog post. The form says you'll be notified when the MCP becomes available. It doesn't promise you a place in the beta.

The two pages don't quite match on timing. The press release says "private beta in early 2027". The blog post says the links are coming to Creative Cloud customers in early 2027 and doesn't mention a private beta. Plan around the press release, because a private beta means some people will wait longer.

## What Adobe hasn't said

As of 21 December 2026, neither of those pages says:

- who will get into the private beta
- which AI apps it will work with (they say "third-party agent" and don't name Claude or ChatGPT)
- what it will cost, or which Creative Cloud plan you'll need
- which Premiere Pro or After Effects edits it can make
- how undo will work

If a page tells you any of those things, check where it got them.

## Three Adobe things that are easy to mix up

| Name | What it is | Where things stand |
| --- | --- | --- |
| Local MCP link | Lets an outside AI app work in your Premiere Pro and After Effects files | Previewed. Private beta in early 2027 |
| Adobe for Claude (first called Adobe for creativity) | Adobe tools inside a Claude chat. You upload clips and ask for a quick cut, or a resize for Reels, TikTok or Shorts | Out since [April 2026](https://blog.adobe.com/en/publish/2026/04/28/adobe-for-creativity-connector) |
| AI Assistant | Adobe's own assistant, inside its apps, including Premiere and After Effects | Beta |

The middle one causes the most confusion, because Premiere is on its list of apps. Adobe's [help page](https://helpx.adobe.com/creative-cloud/apps/integration-with-other-apps/adobe-connectors/adobe-for-claude.html) describes uploading clips to the chat. It doesn't mention opening your Premiere Pro project or changing its timeline, and it doesn't list After Effects at all. It's a fair choice for a quick social resize. It isn't the local link.

## What works today

Cutline connects the Claude desktop app to the Premiere Pro or After Effects project you have open on your Mac. You type the edit, it happens on your timeline, and Claude tells you what changed.

For example, this takes every long pause out of an interview:

`Remove every pause longer than 0.4 seconds on A1 in this sequence and close the gaps.`

The cuts are ordinary cuts you can change by hand. One click on **Undo last change** takes the whole change back. In Premiere Pro, Cutline also copies your sequence before a big batch of edits.

It has limits too. It's Mac only. It works with the Claude desktop app, and a paid Claude plan is best. It costs $14 a month or $120 a year after a 7-day free trial, and the trial asks for a card. For a single cut, your keyboard is quicker.

[How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html) covers the setup and the full list of limits.

## Five things to test when Adobe's link opens

This is what we'd try first, on a copy of a project, with any AI tool that edits your timeline. The first one comes from our own tests in the Premiere Pro beta.

1. **Undo, properly.** Edits made by a script don't behave like edits made by hand. When we cut a test sequence at three points through Premiere Pro's scripting, the History panel gained 36 steps. When we moved or trimmed clips the same way, it gained none, so Cmd+Z would skip that change and take back whatever came before it. Cutline's own undo exists to cover both. Adobe's link may work differently, so make one change, undo it, and check the clips are back where they started.
2. **Sound and picture staying together.** Ask for a cut in the middle of an interview, then check sync at the end of the sequence, where any slip shows.
3. **Whether it saves without asking.** Look for the unsaved mark in the title bar after a change. You want that decision to stay yours.
4. **What leaves your computer.** Working locally means the project stays on your machine. The AI app still has to be told something, such as clip names, transcripts or still frames. On client work, find out which. [Our NDA guide](/guides/ai-client-footage-nda.html) has the questions to ask.
5. **What it uses up.** Your AI app has its own limits, and Adobe hasn't said whether the link will spend Firefly credits. Its own assistant [does](/guides/premiere-pro-ai-assistant-credits.html).

## Should you wait for Adobe's?

**Wait if** you're curious but have no job for it yet. Nothing you do now will be harder next year, and Adobe's version may suit you better.

**Don't wait if** you lose hours every week to pauses, gaps, audio levels or versions. A private beta early in the year doesn't tell you when everyone gets it, and Adobe hasn't given a date for that.

Either way, the edits you make today are safe. They're normal clips, cuts and keyframes in your own project, and they stay there whichever tool you use next.

## Questions people ask

### Is there an official Adobe MCP server for Premiere Pro?

Not one you can install as of 21 December 2026. Adobe has previewed a local MCP link for Premiere Pro, After Effects, Photoshop and Illustrator, with a private beta due in early 2027. Editors have been asking: [the request on Adobe's forum](https://community.adobe.com/feature-requests-730/official-model-context-protocol-mcp-server-for-premiere-pro-1644303) had 55 votes when we looked, and no reply from Adobe staff.

### How do I join the private beta?

Adobe hasn't said. The nearest thing is its [form for updates](https://survey.adobe.com/jfe/form/SV_e9ch9LUoFApKrum).

### Can Adobe for Claude edit my Premiere Pro timeline?

Adobe's help page doesn't say it can. It describes uploading clips to the chat for quick cuts and resizing.

### Will Adobe's MCP link work with Claude?

Adobe hasn't named the AI apps it will support. Its announcement says "third-party agent".

### Can Claude edit my open Premiere Pro project now?

Yes, with a plugin that connects the two. Cutline does this on a Mac, through the Claude desktop app.

### Will Cutline still work when Adobe's version arrives?

Cutline doesn't depend on it, and the two do a similar job. If Adobe's turns out to be the better choice for some work, this page will say so.

## Related guides

- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
- [How to use Claude in After Effects](/guides/after-effects-with-claude.html)
- [What MCP means for video editors](/guides/mcp-for-video-editors.html)
- [Will my plugins stop working when Adobe moves to UXP?](/guides/cep-to-uxp-premiere-pro-after-effects.html)

We'll update this page when Adobe opens the beta. If something here is wrong, tell us at [hello@cutlineai.com](mailto:hello@cutlineai.com).
