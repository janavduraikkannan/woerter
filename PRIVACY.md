# Wörter Privacy Statement

*Last updated: December 3, 2026 (optional “Report a problem” button added)*

This page explains, as plainly as possible, what information Wörter stores, where it goes, and who can see it. Wörter is a free practice site made by a student for high school German classes, and one of four sister sites: [Verba](https://janavduraikkannan.github.io/verba/) (Latin), [Palabras](https://janavduraikkannan.github.io/palabras/) (Spanish), [Mots](https://janavduraikkannan.github.io/mots/) (French) and [Wörter](https://janavduraikkannan.github.io/woerter/) (German). It is not run by a company, a school or a school district.

## Our honest promise

Wörter keeps as little about you as it can, and tells you plainly about everything it does keep. **Wörter cannot promise that anything you give it is private or secure.** Wörter has no database server of its own (only a small relay that passes AI requests along without saving them, and a small counter that saves an anonymous visitor count (see [Counting visitors](#counting-visitors)), and a small inbox that saves a question only when you choose to report it (see [Reporting a problem](#reporting-a-problem-optional))), no staff, and no way to encrypt your data. Your practice happens in your own browser. If you choose to make an account or join the leaderboard, that information is stored with Google Firebase, is not encrypted, and can be seen by the site's owner and, for leaderboard information, by anyone. Other companies you connect to through Wörter, such as the AI company that checks your answers, have their own privacy policies, and Wörter cannot make any promises about what they do. **Only give Wörter information you would be comfortable with anyone seeing.** Never type your address, your phone number or other personal details into Wörter, and never use a password for Wörter that you use anywhere else.

## At a glance

| Information | Where it's kept | Who can see it |
| --- | --- | --- |
| Your progress and settings (without an account) | Only in your browser | Only you, on that browser |
| A random visitor ID (to count visitors) | Your browser. The counter keeps only a scrambled copy of it, with the date and the site name | The site's owner, as totals and charts |
| Your AI key (not saved) | Nowhere; it is only used while the page is open | The AI company it belongs to. With the relay on, it also passes through the Wörter relay, which doesn't save it |
| Your AI key (saved to this browser) | Your browser, as plain text | Anyone who can use your browser |
| Your AI key (saved to your account) | Google Firebase, as plain text | Anyone with your account key, and the site's owner |
| Your account (progress, settings, full profile) | Google Firebase, not encrypted | Anyone with your account key or your username and password, and the site's owner |
| Your password (only if you set one) | Nowhere; only a scrambled, one-way form is kept | No one |
| Your leaderboard entry and public profile | Google Firebase, public | **Anyone on the internet** |
| A question you choose to report (only if you press “Send report”) | A small database on Cloudflare, for up to 90 days | The site's owner |
| Whether the “Report a problem” button is shown | Your browser, and your account if you have one | Only you, and the site's owner if it is in your account |
| Sentences, your answers and your questions to Fröhlix | Sent to the AI company you chose (through the Wörter relay, unless you switch it off) | That company, under its own policy. The relay passes them along without saving them |

## What Wörter stores

### In your browser

Wörter saves these in your browser's local storage, on your device only:

- Your XP, level, daily and weekly streaks, and the date you started.
- Your chosen topics, exercise settings, sentence-builder choices and light or dark mode.
- Whether you've finished the welcome tour, and whether you've switched the AI relay off.
- Whether the “Report a problem” button is shown (`verba.reports`, on unless you turn it off in Settings; the practice sites share this setting).
- Your AI key or keys and their order, **only if** you tick "Remember key(s) on this browser." They are stored as plain text.
- Your account key, if you have signed in on this browser.
- Your profile details, if you have filled any in.
- A small cache of other students' leaderboard pictures, so the leaderboard loads faster.
- A random ID used to count visitors (`lang-vid`), and the date each site last counted you (`lang-ping-` followed by the site's name). See [Counting visitors](#counting-visitors). They are not tied to your account.

Wörter does not use cookies, advertising, or tracking of what you do. It does keep an anonymous count of how many people use the sites, described under [Counting visitors](#counting-visitors). You can erase everything Wörter keeps in your browser by clearing this site's data in your browser settings. If you haven't saved your account key somewhere else, clearing it means you can't get back into your account.

### In an account (optional)

Accounts are optional. An account is one document in Google Firebase (Cloud Firestore), named after your account key. It contains:

- Your progress: XP, streaks and the date you started.
- Your settings: topics, exercise choices, sentence-builder choices and whether the “Report a problem” button is shown. If your browser and your account disagree about that last one, your account's choice is used.
- Your whole profile, including your first and last name if you entered them, even if you chose not to show your name on the leaderboard.
- Your AI key or keys, **only if** you tick "Save key(s) to my account." They are stored as plain text.

**Your account key, and your username and password if you set one, are the only things protecting your account.** Anyone who has your key, or your username and password, can open, read and change your account. Keep them private, and never post them anywhere.

### Password login (optional)

You can set a password so you can log in with your username instead of your account key. Your account key keeps working either way. **Wörter never asks for an email address.**

- **Your username is your login name.** Usernames are public (they're on the leaderboard and in profile links), so anyone can see the name you log in with. Only your password keeps others out.
- **Your password is never stored.** Your browser stretches your username and password together into a scrambled code. Part of that code names a small login record in Google Firebase, and the rest locks your account key inside it. Your password can't be read from the record. Logging in recomputes the code; a wrong password simply finds nothing.
- **A lost password can't be recovered.** There is no "forgot password," and the site's owner can't reset it either. If you still have your account key, log in with it and set a new password. If you lose both, the account is gone.
- **Only someone logged in to the account can change or turn off its password.** The rules check this using your account key.
- **Changing your username switches your password off**, and you set it again.
- **This is not bank-level security.** Someone could try guessing your password. Use a long password you don't use anywhere else. Wörter is a free project and can't promise your account is safe.

### On the leaderboard and your public profile (optional)

If your account is on the leaderboard, a separate public entry is stored in Google Firebase. It is named with a scrambled version of your account key, so it never reveals the key itself. It contains:

- Your XP, this week's XP, your current and best streak, and the dates of your last practice and when you started.
- Anything you add to your profile: display name, username, school, current German course, profile picture (a famous figure or landmark from the German-speaking world, from Wikimedia Commons, or a small copy of a picture you upload), bio, motto and banner.
- Your first and last name, but only if you chose to share it with students at your school or with everyone.

**All of this is public.** It can be read by anyone on the internet who knows how to look, **even if you chose "only students at my school."** That setting only changes what the Wörter leaderboard shows; it does not hide the information. A picture you upload is shrunk to a small square and stored with your entry, where anyone can see it.

You can turn your leaderboard entry off at any time in your account settings. Doing that clears your profile details from the public entry. Wörter's rules do not let anyone, including you, fully delete an entry or an account from the site itself; see [Deleting your information](#deleting-your-information).

### Usernames

Each username can belong to only one student. Wörter keeps a public list matching each username to the leaderboard entry that owns it.

## Shared with the other practice sites

The four practice sites, [Verba](https://janavduraikkannan.github.io/verba/) (Latin), [Palabras](https://janavduraikkannan.github.io/palabras/) (Spanish), [Mots](https://janavduraikkannan.github.io/mots/) (French) and [Wörter](https://janavduraikkannan.github.io/woerter/) (German) use **one account system**. An account key, username or password made on any of them works on all of them, and they store your account in the same Google Firebase document.

- **Shared between the sites:** your account key, username, password login, profile (names, school, picture, bio, motto, banner), AI provider choice and any AI keys you saved to your account.
- **Separate for each language:** XP, levels, streaks, weekly XP, chosen topics, exercise settings and your course. German progress is stored in its own section of the account document.
- **Leaderboards are separate.** Wörter has its own public German leaderboard entry, with the same scrambled name as your entries on the other sites and the same username, but only your German XP, streak and German course.
- On the same browser, signing in on one site signs you in on the others, because all the sites are hosted at the same address (janavduraikkannan.github.io).

## Counting visitors

To learn how many people use the practice sites (Verba, Palabras, Mots and Wörter), for example to show how many students they have helped, the sites keep an anonymous count of visitors. This is how it works:

- The first time you visit any of the sites, your browser makes a random 32-character ID and saves it in your browser (`lang-vid`). It is not made from your name, account, device or anything else about you. The sites share one browser storage area, so the same ID is used on all four.
- About once a day for each site, your browser sends that ID and the name of the site to a small counter program run on **Cloudflare Workers**. Opening two tabs, or a send that fails and is tried again, can send it more than once; the counter ignores repeats.
- The counter scrambles the ID with a secret value that only the counter knows, and saves **only** three things: the date, the name of the site, and the scrambled ID. It does not save your IP address, your browser or device details, your name, your account, your progress, or anything you do or type on the site. The scrambled ID cannot be turned back into the ID in your browser, and it is never linked to an account, a profile or the leaderboard.
- Because the ID is the same on every site, someone who uses two sites is counted once for each site and once in the total for all sites. That is the only reason the ID is shared.
- If your browser sends a Global Privacy Control or Do Not Track signal, the sites do not make an ID and do not send anything.
- The dashboard the site's owner uses shows only totals and charts: how many different people there were per day, per week and overall, for each site and for all of them together. These numbers are estimates. Clearing your browser data, using a private window or using another device makes a new ID, so you would be counted again. The owner also runs the counter's database, so could look at the saved rows, but they hold only the date, the site name and the scrambled ID, nothing that says who you are.
- Cloudflare runs the computers the counter works on and may keep basic request logs, such as your IP address. The counter itself uses your IP address only for a moment, to limit how many requests one place can send, and does not save it. [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)

The counter's code is public in the Verba repository ([stats/worker.js](https://github.com/janavduraikkannan/verba/blob/main/stats/worker.js)) for anyone to check.

## Reporting a problem (optional)

When an answer is marked wrong, Wörter shows a **Report a problem with this question** button. It lets you send a copy of that one question to the person who runs Wörter, so they can look at it and fix mistakes in the grading, the sentences or the vocabulary.

- **Nothing is sent unless you choose to send it.** Pressing the button only opens a window that says what will be sent and shows the exact data. Nothing leaves your browser until you press **Send report** in that window. Wörter never sends a report by itself, in the background, or for any question you didn't choose.
- **Why the button is on by default.** The button is on for everyone only so that you have the *choice* to report. Having it on does not send anything. If it were off by default, nobody would ever be given that choice. You can turn the button off at any time with the gear (Settings) at the top of the page. The setting is saved in your browser, and in your account if you have one; if the two disagree, your account's choice is used. With the button off, it never appears.
- **What is sent.** The sentence and its words, the vocabulary shown, the topic, your answer, the site's answer, how Wörter's built-in checker and the AI graded your answer (including the AI's explanation and its own reply, with any “thinking” text the AI company sends back), the feedback you were shown, any questions you asked Fröhlix about that sentence and Fröhlix's replies, the optional note you type, the site's name and the time it arrives. **Anything you type in your answer, in a question to Fröhlix or in the note is sent too, so don't type personal details.** The window shows all of it before you send.
- **What is never sent.** Your name, username, account key, password, AI keys, profile, XP or leaderboard entry, and your browser or device details. Wörter doesn't save your IP address (see below).
- **Where it goes.** To a small database run for the practice sites on **Cloudflare Workers (D1)**. The Worker uses your IP address for a moment, only to limit how many reports one place can send, and does not save it. Cloudflare runs the computers it works on and may keep basic request logs, such as your IP address. [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)
- **Who can read it.** Only the site's owner, on a private page. Reports are not public and are not linked to your account.
- **How long it is kept.** Reports are deleted automatically after 90 days, and the owner deletes each one sooner once it has been dealt with. Because a report isn't linked to you, you can't ask for one report to be found and removed afterwards.
- **No other use.** The owner reads reports only to find and fix mistakes.

The inbox's code is public in the Verba repository ([reports/worker.js](https://github.com/janavduraikkannan/verba/blob/main/reports/worker.js)) for anyone to check.

## What the site's owner can see

The owner of Wörter runs the Firebase project and can see **everything stored in it**: every account (including full names and any AI keys saved to accounts), every leaderboard entry, and every username. The owner can also read every question a student chose to report (see [Reporting a problem](#reporting-a-problem-optional)). The owner cannot see what is only in your browser, cannot see AI keys you haven't saved to an account, and does not receive your conversations with Fröhlix. The relay's code passes AI requests and AI keys along without saving or logging them. In principle the owner could change that code, so the code is public in the Verba repository ([relay/worker.js](https://github.com/janavduraikkannan/verba/blob/main/relay/worker.js)) for anyone to check.

The owner will not sell your information or use it for anything except running Wörter. Because Wörter is a free project run by one student, it cannot offer the protections a company or school system can.

## Other companies Wörter uses

Wörter relies on other companies to work. When your browser talks to them, they receive your IP address and basic browser information, and they handle it under their own privacy policies, not this one.

### Hosting and accounts

- **GitHub** hosts the website and may keep visitor logs, including IP addresses. [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Google Firebase (Cloud Firestore)** stores accounts, the leaderboard and usernames, and may keep request logs. [Firebase privacy](https://firebase.google.com/support/privacy) · [Google Privacy Policy](https://policies.google.com/privacy)
- **Cloudflare Workers** runs the visitor counter (see [Counting visitors](#counting-visitors)) and the report inbox (see [Reporting a problem](#reporting-a-problem-optional)), and may keep basic request logs. [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)

### The Wörter AI relay

When the relay is on (it is unless you switch it off), your browser sends each AI request, including your AI key, to a small program run for Wörter on **Cloudflare Workers**. The relay forwards the request to the AI company and passes the answer straight back. It only accepts requests from the practice sites at janavduraikkannan.github.io, only forwards them to the AI companies listed below, and does not save or log the request, the answer or your key. Cloudflare runs the computers it works on and may keep basic request logs, such as your IP address. [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)

To stop using the relay, untick "Send AI requests through the Wörter relay" under the AI key box. Your browser then talks to the AI company directly. If the relay ever stops working, your browser also falls back to talking to the AI company directly.

### Things the page loads

- **Google Fonts** provides the fonts. [Google Fonts privacy](https://developers.google.com/fonts/faq/privacy)
- **jsDelivr** provides the confetti code. [jsDelivr privacy policy](https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net)
- **Wikimedia Commons** provides the preset profile pictures and their credits. [Wikimedia privacy policy](https://foundation.wikimedia.org/wiki/Policy:Privacy_policy)

### AI companies

When an answer needs checking or you ask Fröhlix a question, your browser sends that sentence, the correct answer, the vocabulary, your answer, your question and your earlier questions about that sentence **to the AI company whose key you entered**, through the Wörter relay unless you switch it off. The relay passes them along without saving them, so Wörter never keeps these requests. Only the company you chose receives them, and it may store them, review them or use them to improve its products, depending on its policy and on whether you use a free plan. **Free plans often allow more use of your data.**

| Company | Privacy policy |
| --- | --- |
| Groq | [groq.com/privacy-policy](https://groq.com/privacy-policy/) |
| Google Gemini | [Gemini API terms](https://ai.google.dev/gemini-api/terms) · [Google Privacy Policy](https://policies.google.com/privacy) |
| OpenRouter | [openrouter.ai/privacy](https://openrouter.ai/privacy) |
| Cerebras | [cerebras.ai/privacy-policy](https://www.cerebras.ai/privacy-policy) |
| Mistral AI | [mistral.ai/terms](https://mistral.ai/terms) |
| Hugging Face | [huggingface.co/privacy](https://huggingface.co/privacy) |
| Cohere | [cohere.com/privacy](https://cohere.com/privacy) |
| OpenAI | [openai.com/policies/privacy-policy](https://openai.com/policies/privacy-policy/) |
| Anthropic | [anthropic.com/legal/privacy](https://www.anthropic.com/legal/privacy) |
| xAI | [x.ai/legal/privacy-policy](https://x.ai/legal/privacy-policy) |
| Gonka Broker | [gonkabroker.com](https://gonkabroker.com) (requests are run on GPUs operated by independent hosts in the Gonka network) |

When you sign up for an AI key, the email and details you give go to that company, not to Wörter.

## Students and age

Wörter is meant for high school German students.

- Some AI companies require account holders to be 18 or older. Groq's rules do. If you are under 18, ask a parent or guardian to create the key with you.
- Use a personal email to sign up for an AI key, not a school email, unless a teacher or other school staff member has said it's OK.
- Accounts and the leaderboard are optional. You can use every practice feature without one.
- Don't put your real name, school or picture on the leaderboard unless you, and a parent or guardian if you're under 18, are comfortable with it being public.

## Keeping your information safe

- Keep your account key private, like a password, and store a copy somewhere safe, even if you also set a password.
- If you set a password, pick one you don't use for anything else.
- Only save AI keys to your browser on a device that only you use.
- Never put personal details into the chat with Fröhlix or into your profile.
- If you think someone knows your password, log in and change it in the Account window. If you think someone else has your account key, stop using that account and make a new one. If an AI key may have leaked, delete it on that company's website and make a new one.

## Deleting your information

- **In your browser:** clear this site's data in your browser settings.
- **Visitor count:** clearing this site's data gives you a new random ID. The counter never keeps your browser's ID, only a scrambled copy, so it cannot find your records afterwards and they cannot be deleted one by one.
- **Reported questions:** they delete themselves after 90 days. They aren't linked to you, so they can't be looked up and removed one by one.
- **On the leaderboard:** turn the leaderboard off in your account settings. This clears your profile from the public entry.
- **Your password login:** click "Turn off password login" in the Account window. This switches off the login record.
- **Your account and leaderboard entry:** you can't delete these yourself from the site. Ask the site's owner to delete them. Don't post your account key publicly to do this.
- **With an AI company:** follow that company's own instructions.

## Changes

If Wörter starts storing something new, this page will be updated first. The date at the top shows the last change. The full history of this page is public in this repository.

## Questions

Questions about privacy can be sent to the site's owner through this repository's [issues](https://github.com/janavduraikkannan/woerter/issues). **Never include an account key, a password, an AI key, or other personal details in an issue,** because issues are public.
