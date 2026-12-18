# Premiere Pro's AI Assistant and Firefly credits: what it costs and how far your plan goes

Since 6 November 2026 the AI Assistant in Premiere (beta) spends the Firefly credits in your Adobe plan. Here's how many credits each plan has, what Adobe's other AI features cost, and how to avoid a surprise.

Yes, Premiere's AI Assistant uses credits. Since 6 November 2026 every reply comes out of the Firefly generative credits in your Adobe plan, and Adobe says it can't tell you the cost before you send a request. How far that goes depends almost entirely on which plan you have: a Creative Cloud Pro plan has 4,000 credits a month, and a Premiere-only plan bought since June 2025 has 25.

We make Cutline, a plugin that lets Claude edit in Premiere Pro, so read this knowing that. Everything in the first five sections comes from Adobe's own pages, checked on 18 December 2026, and applies whether you ever use Cutline or not.

## What changed on 6 November

The AI Assistant arrived in Premiere (beta) in June 2026 with its own free daily allowance, separate from your plan's credits. On 6 November an Adobe community manager [announced](https://community.adobe.com/announcements-732/premiere-ai-assistant-now-uses-firefly-credits-from-your-plan-1654584) that the daily and weekly limits were gone and the Assistant would "use Firefly credits from your Adobe account's plan".

Adobe's [AI Assistant FAQ](https://helpx.adobe.com/premiere/desktop/premiere-ai-assistant/assistant-faq.html) (updated 8 December) puts it in two sentences: using the Assistant consumes Firefly credits, and generative actions it starts, such as making new video, consume credits as well.

## How many credits your plan has

From Adobe's [generative credits FAQ](https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html), updated 27 November 2026.

| Plan | Credits a month |
| --- | --- |
| **Creative Cloud Pro** (the old All Apps plan) | 4,000 |
| **Premiere single app**, bought before 17 June 2025 | 500 |
| **Premiere single app**, bought on or after 17 June 2025 | 25 |
| **Creative Cloud Standard** | 25 |
| **Firefly Standard, Pro, Pro Plus, Premium** | 2,000, 4,000, 10,000, 50,000 |

- **They reset on your billing date** and don't roll over.
- **Several plans add together.** The total resets on the billing date of the plan you bought first.
- **To see what's left,** open your [Adobe account page](https://account.adobe.com) and select your profile picture in the top right corner. It shows credits left and credits in your plan.

## What one request costs

Adobe doesn't publish a price for the Assistant. Its credits table lists dozens of features and the Assistant isn't among them. Three things are confirmed:

- **You find out afterwards.** Each reply has a credits icon. Hover over it to see what that request and reply used.
- **There's no estimate beforehand.** Asked in the announcement thread whether the cost can be checked first, the community manager replied that it's "not possible to estimate the amount of credits", because it depends on the sequence or project and the tools the Assistant needs.
- **A poor result still costs.** The FAQ says the Assistant can use credits even if it finishes only part of a task or makes edits that need more work, and that Adobe can't return credits "based solely on the result".

In the same thread, on 17 December, one user reported a single reply that used 54 credits while they were only chatting with the Assistant. That's one person's report, not a rate. But it's more than two months of the credits in a 25-credit plan.

Adobe's pages also don't say whether the Assistant counts as a "standard" feature, which Creative Cloud Pro and Firefly plans get without limit, or a "premium" one that spends credits. The reports in the thread suggest it spends them. The icon on your own replies will tell you for certain.

## What Premiere's other AI features cost

These do have published prices, in the same FAQ.

| Feature in Premiere | Credits |
| --- | --- |
| Generative Extend, 1080p at 24 fps | 100 a second |
| Generative Extend, 1080p at 30 fps | 125 a second |
| Generative Extend, 4K at 24 fps | 150 a second |
| Generative Extend, 4K at 30 fps | 175 a second |
| Enhance Audio | 2 a minute |
| Separate Crosstalk | 1 a second |
| Generate Soundscape | 30 each time |
| Generate Music | 20 a minute |

What that means on a real job, by our own arithmetic:

- **4,000 credits is 40 seconds of Generative Extend** at 1080p and 24 fps. A two-second extension is 200 credits.
- **Enhance Audio on a 30-minute interview is 60 credits.** Separate Crosstalk on the same interview is 1,800.
- **A 25-credit plan covers a quarter of a second of Generative Extend,** or twelve and a half minutes of Enhance Audio.

All of these come out of the same monthly credits as the Assistant.

## Five ways to avoid a surprise

1. **Check your balance before a long session.** Account page, profile picture, top right.
2. **Hover over the credits icon after your first few requests.** It's the only measure there is. Two or three typical requests on your own project will tell you more than any guide.
3. **Set the permission mode.** The button is in the prompt bar. **Only ask before disk and generative actions** makes the Assistant stop before it generates media, which is where the published prices are highest. **Always ask permission** stops it before every action. Neither shows you a cost.
4. **Keep small jobs on the keyboard.** A bin, a label or a rename done by hand uses no credits.
5. **Know what happens at zero.** You'll see a notice in the Assistant when you're low, and you can buy more inside Premiere. Otherwise you wait for the reset, or add a Firefly plan or a [credit add-on](https://www.adobe.com/ai/overview/generative-credits.html) of 2,000 credits or more. Prices differ by country.

## What the Assistant does well

It would be unfair to list only the costs. Adobe's [overview](https://helpx.adobe.com/premiere/desktop/premiere-ai-assistant/overview.html) says the Assistant can organise bins, rename and label clips, make transcripts, detect slates, add markers, build stringouts and rough assemblies, create caption files, add effects, reframe, mask and grade.

- It's built into Premiere, in **Window > AI Assistant**. There's nothing to install.
- Its edits go into Premiere's own undo history, and an **Undo** button takes back everything from its last turn.
- Adobe says your content isn't used to train generative AI models.
- Some of its tools run on your computer and others send media to the cloud. Adobe says it will make clear which is which.

It's still a beta. You can't connect a different AI model to it.

## Where Cutline fits

Cutline connects the Claude desktop app to the Premiere Pro project you have open on your Mac. It doesn't use Adobe credits. It runs on your Claude plan instead, and Claude has limits of its own: a five-hour one and a weekly one. [Claude usage limits for video editors](/guides/claude-usage-limits-video-editing.html) has the numbers we measured.

So the choice is mostly about which allowance you'd rather spend.

- **If you have Creative Cloud Pro and don't pay for Claude,** try Adobe's Assistant first. It's already in your plan, and it does things Cutline doesn't, such as transcripts and generated video.
- **If you already pay for Claude and have a 25-credit Adobe plan,** routine timeline work through Cutline won't touch your Adobe credits. For example: `Remove every pause longer than 0.4 seconds on A1 in this sequence and close the gaps.`

Cutline's limits: it's Mac only, it works with the Claude desktop app, it needs a paid Claude plan, and it costs $14 a month or $120 a year after a 7-day free trial that asks for a card. [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html) has the full list.

## Questions people ask

### Is Premiere's AI Assistant free?

There's no separate charge, but it isn't unlimited. It spends the Firefly credits that come with your Adobe plan, and has done since 6 November 2026.

### Does a plain text reply use credits?

Users in Adobe's announcement thread say it does, and Adobe's FAQ says simply that using the Assistant consumes credits. Hover over the credits icon on a reply to see what yours used.

### Can I get credits back if the Assistant gets it wrong?

Not for a result you don't like. Adobe's FAQ says it can't return credits based only on the result. That's different from a generation that fails outright, such as a Generative Extend that never finishes: Adobe says those credits usually come back within minutes.

### Do unused credits roll over?

No. The balance goes back to your plan's amount on your billing date.

### Can I turn the Assistant off?

It's a panel, and it does nothing unless you open it and ask. In a company, an administrator can switch it off for everyone in the Admin Console.

## Related guides

- [Adobe MCP for Premiere Pro and After Effects: what's out and what works today](/guides/adobe-mcp-premiere-pro-after-effects.html)
- [Claude usage limits for video editors](/guides/claude-usage-limits-video-editing.html)
- [How to use AI in your edit without losing control](/guides/ai-editing-without-losing-control.html)

Adobe changes credits and plans often, and the Assistant is a beta. If something here is wrong or out of date, tell us at [hello@cutlineai.com](mailto:hello@cutlineai.com).
