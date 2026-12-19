# Can I use AI on client footage under an NDA? What to check, and what to ask the client

Often yes, if the client agrees and you know what the tool sends. Here's how to find out, what Claude and Adobe say they keep, what Cutline sends, and a message you can copy to your client.

Don't assume you can. Most NDAs limit who you may share confidential material with, and an AI service can count as somebody else. Find out what the tool sends off your computer, read the confidentiality clause, and get the client's yes in writing before you start.

We make Cutline, a plugin that lets Claude edit in Premiere Pro and After Effects, so these questions apply to us too, and our own answers are below. This is practical guidance from people who build an editing tool. It isn't legal advice, and for a big job or a strict contract it's worth paying a solicitor to read the clause.

## The question that decides most of it: what leaves your computer?

"AI" covers very different things. Sort the tool into one of these before you read any policy.

| Kind of tool | What leaves your computer | Under an NDA |
| --- | --- | --- |
| **Runs on your computer** | Nothing, if the maker's documentation says the work is done locally | The easiest to agree. Still check whether the contract bans AI outright |
| **Sends information about the edit** | Clip names, times, folder paths, what you type, and sometimes still frames | Names and frames can be confidential. Ask |
| **Uploads your media** | The footage or sound itself | Treat it like sending the rushes to another company. Get a yes in writing |

The middle row is the one people miss. A tool can truthfully say it never uploads your video files and still send a frame from an unreleased film. A still from confidential footage is confidential too. So is a bin called "CEO resignation, take 3".

## What to look for in the NDA

Search the contract for these words and read the whole clause around each one.

1. **"Third party" or "disclose".** Who may you share material with? Some contracts allow subcontractors who accept the same terms. Don't assume an AI company is covered by that.
2. **"AI", "machine learning" or "automated".** Newer contracts may ban it, or allow only tools on a list.
3. **"Store", "systems" or "security".** Some say where material may be kept, which can rule out any cloud service.
4. **"Return or destroy".** You may have to delete everything at the end. Can you do that with the tool's copy, and how long does it take?
5. **"Confidential information".** Check whether it covers the project's existence, names and scripts, as well as the pictures.

If the contract was signed before anyone was thinking about AI and says nothing about it, that isn't a yes. Ask.

## What big clients already say

Netflix publishes its rules for production partners, and they're a useful guide to what a careful client wants. Its [guidance on generative AI](https://studiopartner.netflix.net/studio/generative-workflows-applications-and-use-cases), written for its own scripted live action productions, says pre-release material such as scripts and footage has to go through a "secure path": an enterprise tool, local or offline processing, or a tool Netflix has vetted. It rules out free, personal and unvetted tools for that material.

Your client may never have written this down. Those three routes are still a good thing to offer them.

## What Claude and Adobe say they do with it

We read these pages on 19 December 2026. Policies change, so open the link before you quote one to a client.

### Claude on a personal plan (Free, Pro, Max or Ultra)

- **Training is a setting.** In Claude, open **Settings > Privacy** and look under **Help Improve our AI models**. [Anthropic's instructions](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings) show where it is.
- **If it's on,** Anthropic may keep your data in a de-identified form for up to five years. Turning it off stops future training, but doesn't remove your data from training that has already started.
- **If you delete a chat,** it goes from your history at once and from Anthropic's storage within 30 days.
- **There are exceptions.** Chats flagged for breaking the usage policy can be kept for up to two years. If you press thumbs up or down, or send a bug report, what goes with it is kept for five years. Don't press either on a confidential job. All of this is in [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
- **The permission is your job.** The [consumer terms](https://www.anthropic.com/legal/consumer-terms) say you must have the rights and permissions needed for what you put in.

### Claude on a business plan (Team, Enterprise or the API)

- Anthropic [doesn't train on it by default](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training).
- The [commercial terms](https://www.anthropic.com/legal/commercial-terms) go further than the personal ones. They say what you put in and get back counts as your confidential information, and they limit who Anthropic may share it with.

That second point is the one to show a client. A personal plan with training switched off is a privacy setting. The commercial terms are a promise of confidentiality in a contract.

### Adobe

Adobe's [content analysis page](https://helpx.adobe.com/account/individual/terms-policies-and-regulations/content-analysis-faq.html) says it doesn't analyse your content to train generative AI unless you submit it to Adobe Stock, and doesn't analyse files that stay on your own computer.

It may analyse content on its servers to improve its products. On a personal account you can switch that off at [account.adobe.com/privacy](https://account.adobe.com/privacy). Business accounts are already opted out. **One catch for editors:** Adobe lists certain beta and early access products among the cases where the opt-out doesn't apply. If you cut in Premiere Pro Beta, keep confidential work away from features that send it to Adobe's servers until you've checked.

## If people can be recognised in the footage

This is separate from the NDA, and a client's yes doesn't settle all of it. In the UK, information about a person who can be identified is personal data, and the regulator says [video that captures identifiable people](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/cctv-and-video-surveillance/guidance-on-video-surveillance-including-cctv/what-does-this-guidance-address/) is likely to count. That page is about surveillance cameras, but the definition it uses is the general one.

If you handle that footage on your client's behalf, you're probably their "processor". You then need their [written authorisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/) before passing it to another processor. Take extra care with children, patients, and anyone who was promised anonymity.

## A message you can send the client

Change the parts in brackets. Keep it short, so that it gets an answer.

**Subject:** Using an AI tool on [project]

Hi [name],

I'd like to use [tool] to help with [the jobs, for example taking out pauses and tidying the project] on [project]. I'd still make the editing decisions and check every change.

What it sends to [AI company]: [for example clip names, times, and still frames when it needs to see a shot]. The video files [stay on my computer / are uploaded]. [AI company] says it [does / doesn't] use this for training on my plan, and keeps it for [time]. Their terms are here: [link].

Are you happy for me to use it on this project? If you'd rather I left out still frames, or didn't use it at all, that's fine. Please reply either way so we both have it in writing.

Keep the reply with the contract. If you change tools or plans later, ask again.

## What Cutline sends

Your video and sound files stay on your Mac. Cutline never uploads them. What you type goes to Anthropic, and so does what Cutline reports back so that Claude can do the job:

- sequence, clip, layer and bin names
- times, track layouts, effect settings and marker text
- the names and folder paths of your media files
- **still frames**, when Claude needs to see the picture

We never see your chats, your project or your frames. Anthropic handles them under the terms of your Claude plan. Our [privacy policy](/legal/privacy.html) has the full list.

So if the NDA doesn't allow any of that to reach another company, don't use Cutline on that job. A good setting doesn't get round a contract.

If the client agrees to names and times but not pictures, start the chat with this:

`This project is confidential. Don't export or look at any frames, contact sheets or stills. Work only from clip names, times and sound levels. If a job needs you to see the picture, stop and tell me.`

Claude normally follows an instruction like that, but it's an instruction and not a lock. Read what Claude says it's doing, and don't rely on it where one frame getting out would be serious. Plenty of jobs don't need the picture. Cutline looks for silences on your Mac, for example, and Claude only gets the times.

## Before you start a confidential job

1. Get the client's yes in writing, naming the tool.
2. Check the training setting, or use a plan with commercial terms.
3. Use code names for the project, bins and sequences. Remember that file names and folder paths are sent too.
4. Turn off connectors you don't need for the job.
5. Start a new chat for the job, so you can find it and delete it afterwards.
6. Don't use the thumbs up and down buttons.
7. At the end, delete the chat and note the date.

## Already used AI on something you shouldn't have?

Stop using it on that project. Write down what was sent, when, and to which service. Delete the chat or upload, and check how long the company keeps deleted data. Then read what your contract says about telling the client, and get advice before you guess. If people can be identified in the footage, there may be data protection deadlines as well, so don't leave it until the job is finished.

## Questions people ask

### Is it safe if the AI tool says it doesn't train on my data?

It helps, but it answers a different question. Training is one use of the material. An NDA is usually about whether you shared it at all.

### Does switching off training make Claude confidential?

No. It stops your chats being used for future training. They still go to Anthropic and are still stored. The commercial terms are the ones with a confidentiality promise.

### Are incognito chats enough?

No. Anthropic says [incognito chats](https://support.claude.com/en/articles/12260368-use-incognito-chats) aren't used for training and stay out of your history, but they're still kept for 30 days by default.

### Can I use AI if I blur the faces or rename the files?

Sometimes that's enough for the client, so offer it. It doesn't change the contract, and a voice, a location or a set can give a project away without a face.

### Do I have to tell a client I used AI if there's no NDA?

Check the contract first, because some ask you to. If it doesn't say, telling them is still the better habit. It's a much easier conversation before the job than after it.

## Related guides

- [AI editing without losing control](/guides/ai-editing-without-losing-control.html)
- [Can Claude watch a video?](/guides/can-claude-watch-video.html)
- [What MCP means for video editors](/guides/mcp-for-video-editors.html)

If something here is wrong or out of date, tell us at [hello@cutlineai.com](mailto:hello@cutlineai.com).
