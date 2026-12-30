# FAQ

Short answers to the questions editors ask most about Cutline.


## About Cutline

### What does Cutline do?

You type a request in the Claude desktop app, like "cut out 1:20 to 1:45 and close the gap", "duck the music under A1" or "fade the title in over 10 frames". Cutline makes that change in the Premiere Pro or After Effects project you have open, then tells you what changed. For more examples, see [Commands](commands.html).

### Does Cutline replace me?

No. Cutline is an assistant editor. It does the clicking: cuts, ripples, markers, keyframes, renames and exports. You decide what the edit should be and whether it's right. It reports every change, so you stay in control.

### Who makes Cutline?

Cutline is independent. It isn't made by Adobe or Anthropic. It works with Premiere Pro and After Effects, which are made by Adobe, and with the Claude desktop app, which is made by Anthropic.

### What are add-ons?

Extra tools you switch on in the panel's **Add-ons** page. They're off until you add them.

- **Context** reads your briefs and house rules before it edits.
- **Colour** measures, matches and grades the way a colourist does, in Premiere Pro. Coming soon.
- **Review** lets you leave timestamped notes in Premiere Pro, then ask Claude to make the changes. Included with every plan.
- **Podcast Cut** removes silences and switches cameras to whoever is talking, in Premiere Pro. Also $19.99 once on its own.
- **Name Check** finds misspelt names in your captions and fixes the ones you tick. Included with every plan.
- **Rights List** lists every song and stock clip in your Premiere Pro sequence and where it’s used. Included with every plan.
- **Transitions & Effects** is 50 moves for your cuts, clips and titles. $29.99 once.
- **Hotline** is a bar over Premiere Pro that finds and runs things. $19.99 once.

### Can it grade?

With the Colour add-on, yes, within limits. It measures skin and greys, balances, matches cameras to each other or to a grade you saved, and sets a shared look. It can't set Premiere's Color Mode controls, curves, colour wheels or HSL secondaries, or load LUT files, because Adobe doesn't let any script do that.

### What can it do with YouTube?

It can search YouTube, read a video's details and transcript, and watch a video to describe its shots, pacing and cuts. Only put footage in your edit when you have the right to use it.

## Apps and setup

### Which AI apps does it work with?

The Claude desktop app, and the ChatGPT desktop app on a Mac.

### Does it work with ChatGPT?

Yes, on a Mac, with the ChatGPT desktop app, not the website or phone app. In the panel, open Settings and click Connect ChatGPT, quit ChatGPT fully, open it again and keep the panel open. Start your request with "Use Cutline to". [Cutline in ChatGPT](/help/chatgpt.html) has the steps.

### Which Claude plan do I need?

Cutline runs on your own Claude account, so the AI usage comes from your plan. Editing can use a lot of it, so a paid plan is best: Pro, or Max if you edit a lot.

### Which versions of Premiere Pro and After Effects does it work with?

Use the current versions from Creative Cloud. Cutline is tested on the latest versions (October 2026); tell us if your version gives you trouble.

### Does it work on Windows?

Not yet. Cutline is Mac only today. Windows is coming soon.

### Do I need to code, use Terminal or turn on Adobe debug mode?

No. You double-click the installer, restart your Adobe app, and open the panel from **Window > Extensions > Cutline**. See [Quick start](quick-start.html).

### Do I need a licence key?

Yes. Your licence key is in your Gumroad receipt and library, and it works on one computer at a time. The monthly plan starts with a 7-day free trial, and you get your key straight away. See [Licence and devices](licence-and-devices.html).

## Your work and your data

### Can I undo what it does?

Much of it. Say "undo that", or click **Undo last change** at the bottom of the panel.

In After Effects, each Cutline change is exactly one undo step, and your own Cmd+Z works too. In Premiere Pro, Undo takes back cuts, trims, moves, placed clips, sequence markers and removed silences, even dozens of cuts at once. It can't take back keyframes, scale, position, opacity, volume, effect settings, colour, crop, switching clips on or off, or clip names. When it can't, it says so and changes nothing, so save your project first where that matters. Before big batch edits in Premiere Pro, Cutline also keeps a backup copy of the sequence.

### Will it save over my project?

No. Cutline only saves when you ask it to.

### Does it change my footage files?

No. It edits your project and leaves your media files on disk alone. Deleting items from a project never deletes the files.

### Is my footage uploaded?

No. Cutline never uploads your media files. The connection between Claude and Premiere Pro or After Effects stays on your computer.

What does go to Anthropic, because that's where Claude runs: what you type, the results of each step (clip names, times, track layouts, file names and paths), and any frames the AI looks at to check what's on screen. Anthropic handles this under its own terms for your Claude account.

### Does Cutline collect analytics?

No. Cutline has no usage tracking.

### Does it work offline?

Not really. Claude runs online, so it needs the internet, and so do Cutline's updates.

### What happens to my projects if I stop using Cutline?

Nothing. Everything Cutline did is ordinary Premiere Pro and After Effects edits, so your projects open and work as before.

## Podcast Cut

### What happened to Auto Cut?

It has a new name: Podcast Cut. It's the same tool.

### What does Podcast Cut do?

It takes the silences out of an interview or podcast, and switches cameras to whoever is talking.

### Who gets Podcast Cut?

Anyone can buy it on its own for $19.99. It is already yours if you were a member or on a free trial before Cutline 1.2 came out on 21 December 2026, or own the Founding Edition. If that free trial ends without becoming a membership, it ends with it.

### Is the "first 100 members" offer still on?

No, that offer has ended.

### How do I switch it on?

Cutline updates itself within about 6 hours, or when you restart the Claude app. Then close and reopen the Cutline panel and open Add-ons from the menu at the top right.

## Updates and the future

### How do updates work?

Automatically, in the background. Updates are signed, so only genuine Cutline updates install. The panel reloads itself when one arrives.

### What if Adobe changes its plugin system?

Cutline's panel uses Adobe's CEP extension system. Adobe plans to turn CEP off by default in December 2028, when you can still turn it back on, and to leave it out of new versions from December 2029. The newer system is called UXP, and Cutline's panel has to move to it before then. [The dates, and how to check your other plugins](/guides/cep-to-uxp-premiere-pro-after-effects.html). The Colour add-on already uses UXP.

## Help

### Where do I get help?

Start with [Troubleshooting](troubleshooting.html). If you're still stuck, email [hello@cutlineai.com](mailto:hello@cutlineai.com) with your app version, what you typed and what happened.
