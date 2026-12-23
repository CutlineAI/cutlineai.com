# Privacy policy

What Cutline and this website collect, why, and what you can ask us to do with it.


Version 2026-12-22. Last updated 23 December 2026.

## The short version

- Your footage and projects stay on your computer. Cutline never uploads your media.
- What you type, and what Cutline reports back, goes to your own AI provider, because that's where the AI runs. We never see it.
- We see very little: your email if you buy or write to us, your name and email if you sign up for something free, and a scrambled (hashed) copy of your licence key, a random device ID and your computer's name when Cutline checks your licence.
- No cookies and no advertising, on this site or in Cutline. Cutline itself has no analytics. This website counts page views without cookies, and we only see totals.

## Who we are

Cutline ("we", "us") decides how the data described here is used, which makes us the controller under UK data protection law. Contact us at hello@cutlineai.com. We're registering Cutline as a UK company, and we'll add the company name, number and registered address here as soon as that's done.

## Using Cutline

### What stays on your computer

Cutline's relay, which your AI app starts, talks to the Cutline panel in Premiere Pro and After Effects over a private connection on your own computer. It doesn't go over your network or the internet.

Cutline doesn't send your media files anywhere and doesn't change them on disk. When you download from YouTube, Cutline keeps a note of each download (the video link, title, channel, its licence, which right you said applies, and the time) in its folder on your computer. That note is never sent anywhere. Silence detection and colour measurements run on your computer. Cutline keeps its settings, a log of what it did (for troubleshooting), and anything you add to its add-ons in its own folder on your computer. The log stays there unless you choose to send it to us.

### What goes to your AI provider

When you ask for an edit, your AI app sends your conversation to your AI provider. That includes what you type, and what Cutline reports back: sequence, clip and layer names, times, track layouts, marker text, effect settings, bin names, and the names and folder paths of your media files. When the AI needs to see the picture, it also includes stills of frames, which aren't your media files.

Your AI provider handles this under its own terms and privacy policy, and your account settings with it, for example whether your chats can be used for training. Check those settings if your projects are confidential. We don't see or store your conversations.

### What comes to us

Cutline's licence service runs on Cloudflare (Workers and KV storage) at updates.cutlineai.com. It keeps only what it needs to run licences, trials and updates:

- **Your licence key, hashed.** We store a SHA-256 hash of the key, never the key itself.
- **A random device ID** that Cutline creates on your computer. It isn't your Mac's serial number or any hardware ID.
- **Your computer's name**, so you can see where your licence is active when you move it. You can change it in the panel.
- **When the key was activated** on that computer, and when it last checked in.
- **When you moved your licence**: up to 3 move times in the last 30 days, so we can apply the move limit.
- **Gumroad's answer** about whether your key and subscription are valid, cached for 12 hours so Cutline doesn't ask Gumroad every time.
- **Your acceptance of these terms**: the terms version, when you accepted, and on which computer.
- **Free trials**: the device ID, the computer name, when the trial started and ends, and a SHA-256 hash of your network's IP address. The hashed IP is used only to limit free trials to 3 per network.
- **Add-ons you buy on their own:** a hash (a scrambled copy) of the email you bought with, which add-on it was, its licence key, and when you bought it and we last checked it, so the add-on unlocks by itself. Gumroad sends us your email with the sale; we use it to make the hash and don't save the email itself.

**Licence checks** also ask Gumroad's licence service whether your key is valid. **Update checks** send your licence key and device ID, so signed updates and add-ons only go to valid licences. They never include your projects, files or conversations.

**Bug reports and suggestions**, only when you agree to send one: the report text (what happened, the steps, what you expected), your Cutline tools version, which Adobe apps and versions were connected, and your macOS version. Each report also carries a scrambled fingerprint of your random device ID, so reports from the same computer can be grouped and limited to 10 a day; the device ID itself isn't kept. Your AI is told to leave out private details such as names, client details and file paths unless they're needed to understand the problem. Reports are stored on the licence service (Cloudflare) until we've read them, for up to 180 days.

There are **no usage analytics**. Cutline doesn't report how you use it.

### Other services Cutline contacts

- **YouTube,** directly from your computer, when you ask Cutline to search, read, watch or download a video.
- **GitHub,** to download two open-source tools the YouTube features use, checked against fixed checksums.
- **Gumroad,** to confirm your licence and subscription are valid.

## Buying Cutline

Gumroad sells Cutline and takes your payment. Gumroad shares your name, email address, country, what you bought and your licence key with us. We never see your card details. We use this to give you your licence, send you important emails about it (such as price changes or problems with an update), and keep tax and accounting records.

## News and offers by email

If you buy Cutline or start a free trial, we may email you news and offers about Cutline and its add-ons, unless you tick the box at checkout that says you don't want them. We use your name, email address and country, what you bought and your answer to the box, which Gumroad shares with us. Every email has a link to stop them, or you can email hello@cutlineai.com. If you start a free trial at checkout and don't join, we keep your name and email address for this until you ask us to stop. If you stop, we keep your address marked so that we don't email you again. If you bought or started a trial before we added the box, we won't send you offers unless you ask for them. We send them with Kit (kit.com). Kit keeps your email address for us, in the United States, and shows us whether an email arrived, was opened or clicked, and whether you unsubscribed.

## This website

This site is hosted on GitHub Pages. GitHub records visitors' IP addresses in its server logs for security. The fonts come from Google Fonts, so your browser sends your IP address to Google when a page loads. The buy buttons take you to Gumroad's checkout; Gumroad's privacy policy covers anything you enter there. The site sets no cookies. If you arrive from one of our links or ads, we add its name to the Buy button's address, so Gumroad can show which one led to a sale. This site stores nothing to do that. To see how many people visit and which pages they read, it uses Cloudflare Web Analytics, which works without cookies. When a page loads, your browser sends Cloudflare the page address, the page you came from, your browser and device type, and your IP address, which Cloudflare uses to work out your country. Cloudflare says it does not use this to identify or follow individual visitors. We only see totals.

If you ask to hear about Cutline for Windows, we keep your email address, the date and the words shown on the box, to tell you. We don't send you offers. It's stored with Cloudflare, with a copy on our own computer, and you can ask us to delete it.

Whichever list you're on, if you ask us to delete you, we delete your details and keep only the date and a scrambled code made from your address, so an old file can't add you back.

## Free tools and sign-ups

Some free things ask for your name and email before you take them, and you can also sign up on the home page, at the end of an article or beside a free tool. We keep your name, your email address, the date, which form you used, the words shown on it, and whether you said yes to marketing. The list is stored with Cloudflare, with a copy on our own computer. We don't keep your IP address with it; it's used briefly to stop abuse of the forms.

For these sign-ups, we only send news and offers if you asked for them, by ticking the box or pressing a button that says so, and each one has a way to stop. If you stop, we keep your address marked so that we don't email you again. You can ask us to delete it.

To keep bots out, the forms use Cloudflare Turnstile. When you use one, your browser loads it from Cloudflare, which receives your IP address and details about your browser and the page, and uses them to tell people from bots. Cloudflare also uses them to improve that check, as its [Turnstile privacy terms](https://www.cloudflare.com/turnstile-privacy-policy/) explain.

Your browser remembers that you've signed up, so the page doesn't ask again. That note stays on your device. It isn't a cookie and isn't sent to us.

## Instagram comments and messages

If you comment a keyword on one of our Instagram posts (for example "EDIT") to ask for a link, Meta passes us your comment, its ID, your Instagram username and user ID through Instagram's official API. We use them only to send you the one message you asked for and a short public reply to your comment. We don't add you to a list or message you again unless you message us. We keep the comment ID for 8 days so we never answer the same comment twice, and otherwise only a count of how many links we've sent. Messages you send us on Instagram stay in Instagram.

## Emailing us

If you write to hello@cutlineai.com, we use what you send to answer you. If you attach a log or screenshot, check it for anything confidential first, because logs can include clip and file names.

## Why we're allowed to use it

- To provide Cutline and your licence: because it's necessary for our contract with you.
- To limit free trials to 3 per network, using a hashed IP address kept for 31 days: because we have a legitimate interest in stopping trial abuse.
- To keep a record that you accepted these terms: because we have a legitimate interest in being able to show it.
- To keep tax and accounting records: because the law requires it.
- To answer your emails and keep Cutline secure: because we have a legitimate interest in doing so.
- To read and fix the bug reports and suggestions you choose to send: because we have a legitimate interest in improving Cutline.
- To send customers news and offers about our own products: because we have a legitimate interest in telling them about what we make, and the email rules allow it when they could say no.
- To send the link you asked for when you comment a keyword on Instagram: because you asked for it, and we have a legitimate interest in answering.
- To give you a free download and keep a record of who has it: because we have a legitimate interest in knowing who uses our free things.
- To send you news and offers: because you said yes, which you can take back at any time.
- To keep bots off the sign-up forms: because we have a legitimate interest in stopping abuse.

We'll only send you marketing email if you've asked for it, or if you're a customer who could have said no at checkout and didn't. You can stop it at any time.

## How long we keep it

| Data | How long |
| --- | --- |
| Hashed licence key, device ID, computer name, activation and last check-in | While your licence is active, then 12 months |
| Licence move times | 30 days, rolling |
| Gumroad's licence answer | 12 hours |
| Free trial records, including the hashed network IP | 31 days |
| Name and email address, for news and offers | Until you ask us to stop, then only the stop mark |
| Record of accepting these terms | While your licence is active, then 6 years |
| Hashed email, add-on name, add-on licence key and dates, for an add-on you bought on its own | Until you ask us to delete it |
| Purchase and tax records | 6 years, as UK tax law requires |
| Support emails | 2 years after the conversation ends |
| Instagram comment IDs from keyword comments | 8 days |
| Free download and sign-up records | Until you ask us to delete them. If you stop our emails, your address stays marked so we don't email you again |
| Bug reports and suggestions you send | Until we've read them, at most 180 days |

## Who else handles it

We use a few providers to run Cutline: Gumroad (sales), Cloudflare (licence service, the sign-up list and its bot check, website visit counts, Instagram link replies and email forwarding), Kit (news and offer emails), Meta (Instagram), GitHub (updates and this website) and Google (fonts). Some of them process data in the United States. Where they do, they protect it with the safeguards UK law requires, such as the UK International Data Transfer Addendum or the UK-US data bridge.

We never sell your data.

## Removing your data

- **From your computer:** in the Cutline panel, open **Settings** and choose **Remove from this computer**. That deletes the panel, the Cutline Companion and Cutline's data on that computer, and frees your licence. Then remove Cutline in the Claude desktop app under **Settings**, **Extensions**.
- **From our licence service:** email hello@cutlineai.com from the address you bought with, and we'll delete your licence records within 30 days. We keep purchase and tax records for as long as the law requires.

## Your rights

You can ask us for a copy of your data, to correct it, to delete it, to restrict or object to how we use it, or to send it to someone else. Email hello@cutlineai.com and we'll reply within a month.

If you're unhappy with how we've handled your data, you can complain to the Information Commissioner's Office at ico.org.uk.

## Changes

We'll update this page if anything changes, and email customers about significant changes.
