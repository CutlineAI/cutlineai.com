# Claude extension won't install on a Mac: what to check

Double-clicked a .mcpb file and nothing happened in Claude? The checks to try in order, from updating the app to the Extensions page.

If you double-clicked a Claude extension (a file ending in .mcpb) and nothing happened, update the Claude desktop app first, then install the file from Claude's Extensions page instead of double-clicking it. Those two are the ones to try first, and neither needs Terminal. Updating is the fix other users say worked.

We make Cutline, a plugin for Premiere Pro and After Effects that installs this way, so read this knowing that. The checks below apply to any Claude extension on a Mac. Where a step comes from Anthropic's own pages, we link them. Where it comes only from other users' reports, we say so. Sources were read on 20 December 2026.

## Why nothing happens

Anthropic [documents three ways](https://claude.com/docs/connectors/building/mcpb) to install a .mcpb: double-click it, drag it into the Claude window, or install it from Claude's settings. No Anthropic page we found says what to do when a double-click does nothing.

Users [reported](https://github.com/anthropics/claude-code/issues/68484) installs failing silently on Macs running Claude desktop version 1.12603.1, in June 2026. One of them saw exactly this after a double-click: no error, no preview, nothing. Anthropic hasn't said what causes it in the reports we read, so we won't guess. The order below follows Anthropic's [general troubleshooting advice](https://support.claude.com/en/articles/10949351) plus what worked for those users.

## 1. Update Claude, then quit and reopen it

Anthropic's [support article](https://support.claude.com/en/articles/10949351) says to make sure you're running the latest version of Claude Desktop, and its first fix for an extension that won't install is to update. Anthropic's [engineering post](https://www.anthropic.com/engineering/desktop-extensions) on extensions also tells desktop users to update to the latest version.

After updating, quit Claude completely with Cmd+Q, open it again and double-click the file once more.

Users [say this worked](https://github.com/anthropics/claude-code/issues/68484): two people on 1.12603.1 said installs started working once they updated, one of them to 1.13576.0. Another user still saw an install fail on a much later version, so it isn't guaranteed. These are users' reports, not an official fix.

**It worked if** a preview of the extension appears.

## 2. Install it from the Extensions page instead

Skip the double-click. In the Claude desktop app, go to **Settings > Desktop app** and select **Manage** next to **Extensions**. If your Settings menu has an **Extensions** row, select that instead ([Anthropic](https://claude.com/docs/connectors/custom/add-unlisted)).

On that page, either:

- **drag the .mcpb file onto it.** Anthropic says Claude then opens a preview of the extension.
- **or click Advanced settings,** find **Extension Developer**, click **Install Extension...** and pick the file ([Anthropic](https://support.claude.com/en/articles/10949351)).

**It worked if** a preview appears with an **Install** button. Select **Install**, confirm, and the extension appears in the list on the Extensions page.

One user [reported](https://github.com/anthropics/claude-code/issues/68484) that Install Extension... failed silently for them too, so this step isn't guaranteed. If it does nothing, carry on.

## 3. Check it isn't already installed

Look down the list on the same Extensions page. If the extension is already there, you don't need to install it again. Check it's switched on.

## 4. Download the file again

Anthropic's [support article](https://support.claude.com/en/articles/10949351) says the .mcpb file must not be corrupted, to download it again if installation fails, and to check you have enough disk space. For Cutline, that's Cutline.mcpb from your Gumroad receipt email or your Gumroad library.

While you're there, check the file name still ends in .mcpb, and hasn't become a .zip or picked up a "(1)" from an earlier download. That last part is our own advice, not Anthropic's.

## 5. Check your organisation allows extensions

This applies if you use Claude through a work or school account. Anthropic [says](https://claude.com/docs/connectors/custom/add-unlisted) an organisation can turn extensions off, in which case **Extensions** doesn't appear in settings at all, or limit which ones are allowed. A blocked extension shows **Disabled** and "Not allowed in your current organization."

Only your organisation's Owner can change that, so ask them.

## 6. Look for a macOS security warning

Anthropic's [support article](https://support.claude.com/en/articles/10949351) says to check **System Preferences > Security & Privacy** for security warnings. That's the wording in Anthropic's article; the name may differ in your version of macOS. If you see a warning about the file or Claude, deal with it there and try again.

## 7. Find Claude's log, in case support asks for it

You don't need to read this yourself. Anthropic's [support article](https://support.claude.com/en/articles/10949351) says Claude keeps its logs on a Mac in `~/Library/Logs/Claude`. To open that folder, choose **Go > Go to Folder** in Finder and paste the path. The same article says `mcp.log` covers connections, and a file named `mcp-server-` followed by the extension's name holds its errors. Send those if someone asks.

## If it still won't install

Email the people who made the extension with your Claude desktop version, your macOS version, what you tried and what happened, and attach those log files if they ask for them.

For Cutline, that's [hello@cutlineai.com](mailto:hello@cutlineai.com). We'll help you get it in. Our [troubleshooting page](/help/troubleshooting.html) covers what to do once it's installed, and the [system requirements](/help/requirements.html) list what you need: a Mac, Premiere Pro or After Effects, and the Claude desktop app.
