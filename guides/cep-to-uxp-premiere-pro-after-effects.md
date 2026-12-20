# Will my Premiere Pro and After Effects plugins stop working? Adobe's move from CEP to UXP in plain words

Not yet. Adobe plans to switch off its older panel system by default in December 2028 and remove it from new versions a year later. Here's which of your tools are affected, how to check, and what to ask the maker.

Nothing is being switched off this year or next in Premiere Pro or After Effects. Adobe's plan is to turn its older panel system, CEP, off by default in **December 2028**, when you can still turn it back on. From **December 2029** new versions of the apps won't include it.

Many of the tools you use aren't affected at all. The ones at risk are panels that open from **Window > Extensions** and whose makers never move them to the newer system, called UXP.

We make Cutline, a plugin for both apps, and its panel is one of the ones that has to move. What that means for our customers is further down.

## The dates

These come from [Adobe's announcement of 24 September 2026](https://blog.developer.adobe.com/en/publish/2026/09/investing-in-the-future-of-creative-cloud-extensibility-uxp-comes-to-our-flagship-applications) and its [migration page](https://developer.adobe.com/uxp/migration-center/). We read both on 20 December 2026. Adobe asks people to treat the dates as high-level targets, so they could move.

| When | Premiere Pro | After Effects |
| --- | --- | --- |
| **Now** | Old panels work. UXP plugins work too | Old panels work. UXP plugins work in the beta version only |
| **April to June 2027** | No change | UXP plugins due in the normal version |
| **December 2027** | Adobe's marketplace stops taking new CEP plugins | No change |
| **December 2028** | CEP off by default. You can turn it back on | CEP off by default. You can turn it back on. The marketplace stops taking new CEP plugins |
| **December 2029** | CEP removed from new versions | CEP removed from new versions |

Plugins already in Adobe's marketplace keep working until the removal, and their makers can still update them.

Photoshop goes first. CEP is off by default there in December 2027, a year ahead of the video apps, so you may see the first warnings in Photoshop.

## What CEP and UXP are

Both are ways for another company to put a panel inside an Adobe app. CEP is the old one. Each CEP panel is really a small web browser running inside Premiere Pro or After Effects. UXP is the replacement, and it's built into the app.

Adobe's reasons are that CEP relies on parts nobody maintains any more, and that it "no longer works reliably". The two are different enough that a maker can't just convert a panel. Adobe expects CEP plugins to be rewritten, so some older free ones may never make it across.

## Which of your tools are affected

| What you have | Affected? |
| --- | --- |
| **Panels under Window > Extensions** | Yes. These are CEP |
| **Panels under Window > UXP Plugins** in Premiere Pro | No. They've already moved |
| **After Effects scripts** (`.jsx` and `.jsxbin` files, including ones with their own window) | No. Adobe [expects them to keep working](https://community.adobe.com/announcements-532/after-effects-is-adding-uxp-plugin-support-public-beta-now-open-1656525) as they do today |
| **Effects and transitions** you apply from the Effects panel | Not by this change. They use a different system |
| **Motion graphics templates, presets and LUTs** | No. They're files, not panels |

Some products are a mixture: an effect that does the work, plus a panel for browsing presets. In that case the effect carries on and the panel is the part to ask about.

## How to check what you've got

**The quick way.** Open Premiere Pro, then look under **Window > Extensions**. Do the same in After Effects. Write down everything there that you'd miss.

**The thorough way.** A panel only shows in the apps it was made for, so the menus can hide things. Every CEP panel has a folder, and [Adobe's CEP documentation](https://github.com/Adobe-CEP/CEP-Resources/blob/master/CEP_12.x/Documentation/CEP%2012%20HTML%20Extension%20Cookbook.md) lists where they live.

On a Mac, in Finder, choose **Go > Go to Folder** and paste each of these in turn:

`/Library/Application Support/Adobe/CEP/extensions`

`~/Library/Application Support/Adobe/CEP/extensions`

On Windows, paste these into the address bar of a File Explorer window:

`C:\Program Files (x86)\Common Files\Adobe\CEP\extensions`

`C:\Program Files\Common Files\Adobe\CEP\extensions`

`%APPDATA%\Adobe\CEP\extensions`

You may not have all of them. We checked the two Mac folders on an editing Mac with both apps on it. There were 18 folders, and seven were Adobe's own, including four copies of its Libraries panel. So don't panic at the number, and don't delete anything. Look for the names you recognise.

## What to ask the maker

Copy this and change the parts in brackets:

Hi, I use [plugin] in [Premiere Pro / After Effects]. Adobe says CEP panels will be off by default from December 2028 and removed from new versions from December 2029. Are you moving [plugin] to UXP? If so, will my licence cover the new version, and will anything be missing from it?

The last part matters. UXP doesn't let a plugin do everything CEP did, particularly starting other programs on your computer, so a rewritten plugin may lose a feature or need a separate helper app.

## What to do, and when

1. **Now:** make the list above. Ten minutes is enough.
2. **Before you pay for a panel outright:** ask the question above. A "lifetime" licence for a CEP panel lasts as long as CEP does, unless the maker is moving it.
3. **During 2027 and 2028:** replace anything whose maker has gone quiet. Do it between jobs.
4. **December 2028:** old panels may vanish after an update. They'll be switched off, not deleted. Adobe says it will be easy to turn CEP back on, though the pages above don't say how.
5. **Before December 2029:** if an old project depends on a panel that never moved, keep the version of the app it works in, and don't update in the middle of that job.

If your panels have disappeared today, this is very unlikely to be the reason. Look for an app update, a panel that hasn't been updated to match, or a broken install.

## What this means for Cutline

Cutline's panel is CEP, so it's on the clock like the others. Part of Cutline already runs on UXP, in a small helper for Premiere Pro that installs with it. The panel and the After Effects side still have to move, and After Effects only opened UXP to everyone in its beta in November.

We have to make that move before December 2029, and we'd want it done before CEP is switched off by default in December 2028. We won't give you a date until we've tested it. Updates install themselves, and they're included in a membership and in the Founding Edition.

## Questions people ask

### Is ExtendScript going away too?

Adobe says its ExtendScript scripts aren't affected by this change. ExtendScript is the scripting language many older tools are written in. A script you run on its own should carry on. A CEP panel that uses ExtendScript behind the scenes is still a CEP panel, so it has to move.

### Will an old version of Premiere Pro keep my old panels?

Adobe says the removal is from new versions, and its roadmap notes that CEP stays available in the two versions before. It doesn't yet say which version numbers those are.

### Should I stop buying CEP panels?

Not if one earns its money now. Two years of use is a long time for a cheap tool. Be careful with expensive one-off licences from makers who won't say what they plan.

### Do I need to install anything to get ready?

No. UXP is already part of current versions of Premiere Pro. When a maker releases a UXP version, you install that plugin in the usual way.

### Does this affect Adobe's own AI connection?

That's a separate piece of work. We keep a page on [Adobe's MCP connection for Premiere Pro and After Effects](/guides/adobe-mcp-premiere-pro-after-effects.html).

## Related guides

- [How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html)
- [How to use Claude in After Effects](/guides/after-effects-with-claude.html)
- [What MCP means for video editors](/guides/mcp-for-video-editors.html)

If something here is wrong or out of date, tell us at [hello@cutlineai.com](mailto:hello@cutlineai.com).
