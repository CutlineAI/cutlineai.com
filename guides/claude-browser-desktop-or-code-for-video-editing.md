# Claude in the browser, the desktop app or Claude Code: which one for video editing?

To make changes in Premiere Pro or After Effects, open the Claude desktop app. Why a browser tab isn't enough, and where Claude Code fits.

Open the Claude desktop app. If you want Claude to make changes in the Premiere Pro or After Effects project you have open, that's where Anthropic documents installing local extensions, which are what can reach your project. As we read Anthropic's pages, the browser version can't reach Premiere Pro on your Mac. Claude Code can, but it's a tool for developers that starts in a terminal, and most editors don't need it.

We make Cutline, a plugin that lets Claude edit in Premiere Pro and After Effects, so read this knowing that. The facts about Claude below come from Anthropic's own pages, checked on 20 December 2026, and apply whichever plugin you use.

## The three at a glance

| What you care about | Browser (claude.ai) | Desktop app | Claude Code |
| --- | --- | --- | --- |
| **Can it work on your open timeline?** | No. Its connectors run from Anthropic's cloud | Yes, through a desktop extension | Yes in principle, through a local server |
| **How you set it up** | Paste a connector's web address. Nothing to install | Install the app, then add the extension file | Install from a terminal, then add each server by command |
| **Plan** | Free (one connector), Pro, Max, Ultra, Team, Enterprise | The app installs on every plan. No plan is stated for extensions | Pro, Max, Ultra, Team, Enterprise or Console. Not Free |
| **Computers** | Any browser | macOS 13 or later, Windows 10 or later, Linux in beta | macOS 13 or later, Windows 10 (1809) or later, Linux |

## Why the browser isn't enough

Claude in the browser can use tools, which Anthropic calls custom connectors. But Anthropic's [guide to custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) says they connect "from Anthropic's cloud", and the server has to be reachable on the public internet. Premiere Pro on your Mac isn't on the public internet, so a browser session has no way in.

The same page says local servers set up for the desktop app "aren't available in claude.ai". It doesn't say anything either way about desktop extensions in the browser. We found no Anthropic page that describes driving local software from a browser tab.

The browser is still fine for talking through an edit or writing a shot list. It just can't do the clicking. If MCP is new to you, [What MCP means for video editors](/guides/mcp-for-video-editors.html) explains the idea.

## The desktop app is the one for editing

Anthropic describes a [desktop extension](https://claude.com/docs/connectors/custom/add-unlisted) as "a local MCP server" that "runs on your device inside Claude Desktop". It comes as one file ending in `.mcpb`. That's what lets Claude read your sequence and make a cut in it.

To add one, Anthropic's steps are: open **Settings**, go to **Desktop app**, select **Manage** next to **Extensions**, drag the file in, then select **Install** and confirm ([same page](https://claude.com/docs/connectors/custom/add-unlisted)). If the tools don't show up, restart the app ([local servers on Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop)). The app has to be signed in to your Claude account.

What it can't do, or where it can catch you out:

- **It has to be open.** Anthropic's [install page](https://support.claude.com/en/articles/10065433-install-claude-desktop) says tasks that use files or apps on your computer need Claude Desktop open. Whether closing the window, rather than quitting, stops an extension isn't documented.
- **Your company can switch extensions off.** On Team and Enterprise plans, an Owner can allow or block them. If an admin turns them off, the **Extensions** row disappears from Settings ([desktop extensions](https://claude.com/docs/connectors/custom/add-unlisted)).
- **Updates depend on where the extension came from.** Ones from Anthropic's directory update themselves. Ones you get straight from a maker update by hand ([local servers on Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop)).
- **It can't see more than you can.** Anthropic says an extension "can access only what you can access" ([desktop extensions](https://claude.com/docs/connectors/custom/add-unlisted)).

**Which plan?** Anthropic's pages don't say extensions need a paid plan, and we couldn't confirm whether they work on Free. Editing uses a lot of your allowance, because Claude reads timelines and looks at frames, so a paid plan is best. That's our advice, not a rule from Anthropic. [Claude usage limits for video editors](/guides/claude-usage-limits-video-editing.html) has the numbers we measured.

## Claude Code is for developers

Claude Code can run local servers too. Its [MCP documentation](https://code.claude.com/docs/en/mcp) says it starts them as processes on your computer, and they stop when Claude Code shuts down. So in principle it can reach Premiere Pro.

But it's built for writing software. You [install it](https://code.claude.com/docs/en/setup) from a terminal and add each server with a typed command. The Free plan doesn't include it: Anthropic's setup page lists Pro, Max, Ultra, Team, Enterprise or Console.

The desktop app also has a **Code** tab that runs Claude Code without a terminal ([Anthropic's setup page](https://code.claude.com/docs/en/setup)). The pages we read don't say whether a desktop extension loads there. Cutline's tools do show up in the Code tab on our own Mac, but we test Cutline in ordinary chats, so that's where we'd use it.

Pick Claude Code if you build your own tools. To type "close the gaps on V1" and have it happen, the desktop app is simpler.

## Where Cutline fits

Cutline is a desktop extension for the Claude desktop app. You type a request in Claude, and Cutline makes the change in the Premiere Pro or After Effects project you have open, then says what changed.

Its limits:

- **Mac only.** This is Cutline's limit, not Anthropic's: the desktop app itself runs on Windows ([install page](https://support.claude.com/en/articles/10065433-install-claude-desktop)).
- **On the Claude side, the desktop app only.** Not the browser, and not Claude Code in a terminal, which we haven't tested. Once Cutline is set up in Claude, it can also connect to the ChatGPT desktop app on a Mac ([Cutline in ChatGPT](/help/chatgpt.html)).
- **Your own Claude account.** AI usage isn't included, and a paid plan is best: Pro, or Max for heavy editing.
- **No terminal.** You don't need the command line or Adobe debug mode.

[How to edit in Premiere Pro with Claude](/guides/edit-premiere-pro-with-claude.html) walks through setup and what it can and can't do.
