# Wörter

**German sentence practice from German I through AP German Language, with Fröhlix the tutor cat.**

**Not published yet.** When it has a GitHub repository, it will live at `https://janavduraikkannan.github.io/woerter/`.

Part of **[Linguae](https://janavduraikkannan.github.io/linguae/)**, the home page for every language site, with one account for all of them.

Wörter is the German sister site of [Verba](https://janavduraikkannan.github.io/verba/) (Latin) and [Palabras](https://janavduraikkannan.github.io/palabras/) (Spanish). It builds fresh German sentences from the topics you pick, then has you translate the whole sentence, English to German or German to English. It checks your answer, tells you exactly what went wrong (a wrong case or ending, a missing umlaut, the verb in the wrong place), and lets you ask Fröhlix, an AI tutor, questions about the grammar along the way.

> **Privacy, in short:** Wörter does not keep your practice on a server: it runs in your browser, and your AI requests and AI key go to the AI company you chose, through the Wörter relay (a small Cloudflare Worker that saves nothing; you can switch it off), and nothing else about you is saved anywhere unless you make an account (apart from an anonymous visitor count: a scrambled random ID, never tied to your account or anything you do, and a single question only if you press Send report on it, which is optional). If you do, your account and anything you put on the leaderboard are stored with Google Firebase, are **not encrypted**, and **are not private**. Read the full [Privacy Statement](PRIVACY.md) before making an account.

## What it does

- **Topics by course.** Grammar topics grouped under German I, German II, German III, German IV and AP German Language: from articles, cases and the present tense, through the dative, two-way prepositions and the perfect tense, to modal verbs, subordinate clauses, adjective endings, the subjunctive II and the passive.
- **Build your own sentence type.** Pick a main structure (statement, negative, question, modal verb, weil or dass clause, command) and what goes inside it (adjectives, possessives, pronouns, an indirect object, places, time expressions, a tense).
- **Focus.** Press Focus on any topic and every sentence will practice it, mixing in your other ticked topics.
- **Whole-sentence translation**, checked first by the site and then, if needed, by the AI. Other correct word orders are accepted (Heute spiele ich … as well as Ich spiele heute …).
- **The site explains mistakes itself**: a wrong article or adjective ending (with the gender and case it needed), a wrong verb form, a missing umlaut, or the right words in the wrong order.
- **Identify the case.** See a highlighted phrase and name why it's in that case: subject, direct object, indirect object, after an accusative or dative preposition, a two-way preposition (wo? or wohin?), a dative verb, possession, and more. Typed for full XP, or multiple choice for half.
- **Extra credit** after a translation. Opening that case's chart voids it.
- **Fair umlaut checking.** ae, oe, ue and ss count as ä, ö, ü and ß. A missing umlaut is pointed out but still counts as correct, unless it changes the word (schon / schön, hatte / hätte). Lowercase nouns are pointed out too. Type umlauts with the buttons, or type `a:` for ä.
- **Fröhlix, the AI tutor cat.** Fēlix's German cousin. Before you answer, he judges whether a question gives away too much; after you answer, you can ask anything.
- **Charts for each sentence** (articles, adjective endings, pronouns, prepositions, the tenses it uses) and a vocabulary list, shown by default and easy to hide.
- **Sie optional.** du and ihr are always used; tick "Use Sie" to practice the formal you too.
- **XP, levels and streaks**, from Schüler to Legende, and a Kranz for finishing AP German.
- **Report a problem.** When an answer is marked wrong, a button lets you send that one question, with details the owner needs to fix it, to the person who runs the site. Nothing is sent unless you press Send report. The button is on by default only so you have the choice, and the gear (Settings) turns it off.

## Accounts are shared with Verba and Palabras

One account works on both sites. Your **account key, username, password, profile and saved AI key** are shared. Your **XP, levels, streaks, topics and course are separate for each language**, and each site has its own leaderboard. German progress is saved in its own part of the same account document (`de`), so saving on one site never erases the other.

## How it works

Wörter is a static website hosted on GitHub Pages, with no server and no build step.

| Path | What it is |
| --- | --- |
| `index.html`, `keys.html`, `getkey.html` | The pages. These are identical on every practice site; Wörter's name, cat and wording are filled in from `site/config.js` |
| `css/` | Styles, identical on every practice site (`main.css` for the app, `usemode.css` for the identify-the-use tab) |
| `js/` | The app, identical on every practice site, one file per part: `core.js` (state and saving), `topics.js` (start screen), `ai.js` and `keys.js` (AI providers and keys), `onboarding.js`, `tutor.js` (asking Fröhlix), `drill.js` (each new sentence), `check.js` (checking answers), `progress.js` (XP and streaks), `sync.js` and `login.js` (accounts), `leaderboard.js`, `pages.js` (profile and ranks pages), `profile.js`, `identify.js` and `usemode.js` (the identify-the-use tab), `vocab.js`, `widgets.js`, `boot.js` (start-up), plus `head.js` and `site-fill.js` (put the site's own text into the pages) |
| `site/` | Everything that is only Wörter: `config.js` (names, wording, courses, ranks, profile pictures), `cat.js` (Fröhlix's personality and the AI prompts), `language.js` (how German behaves in the shared code: typing accents, charts, marking words), `engine.js` (the German sentence engine and answer checker), `uses.js` (extra uses for the identify-the-use tab) and `theme.css` (colours) |
| Shared code | Changed in Verba first, then copied here with Verba's `tools/sync_shared.py`, so every site stays identical |
| Firestore rules | Kept only in [`firestore.rules` in the linguae repository](https://github.com/janavduraikkannan/linguae/blob/main/firestore.rules). The German leaderboard (`boardde`) rules must be published in the Firebase console before it can save |
| `img/frohlix/` | Fröhlix, in every mood (drawn by Linguae's `tools/rig.py`) |
| `img/icons/` | Interface icons |
| `media/` | The key tutorial video, its captions and poster |
| `tools/test-engine.js`, `tools/test-grade.js` | Tests: every topic generates correct, self-checking sentences; the checker handles typical mistakes |

## Contributing and issues

Suggestions, bug reports and pull requests are welcome, but none are guaranteed to be read, answered or accepted. See **[Contributing](CONTRIBUTING.md)**. **Never post an account key, a password or an AI key in an issue or pull request.**

## Credits

- Icons by Lorc and Delapouite from [game-icons.net](https://game-icons.net), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (see `img/icons/LICENSE-game-icons.txt`) Each icon's author is listed in `img/icons/CREDITS.md`., including the castle (Delapouite).
- Day and night switch after Adam Argyle, "Building a theme switch component" ([web.dev](https://web.dev/articles/building/a-theme-switch-component), Apache 2.0), with a sun from [Feather Icons](https://feathericons.com) (MIT) and easings from [Open Props](https://open-props.style) (MIT).
- Confetti by [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC).
- Profile pictures come from [Wikimedia Commons](https://commons.wikimedia.org); each picture's author and license are shown on the site.
- Fonts: Fraunces, Figtree and Gentium Book Plus, from [Google Fonts](https://fonts.google.com) (SIL Open Font License).
- Fröhlix was drawn for Linguae, from Verba's Fēlix.

## License

- **Code:** [GNU Affero General Public License v3.0 or later](LICENSE) (`AGPL-3.0-or-later`). Source files carry SPDX headers. If you run a modified version as a network service, the AGPL requires you to offer your users its source.
- **Content:** [Creative Commons Attribution-ShareAlike 4.0 International](LICENSE-CONTENT) (`CC-BY-SA-4.0`). That means the artwork drawn for the project, the documentation, and the word lists, lesson text, grammar course data and question banks, including those that live inside `.js` files. A file that mixes code and content says `AGPL-3.0-or-later AND CC-BY-SA-4.0` in its SPDX header; a file that is only content says `CC-BY-SA-4.0`.
- **Contributing:** contributions need a signed CLA. See [CONTRIBUTING.md](CONTRIBUTING.md).

### Exceptions

These are **not** covered by the licenses above and keep their own terms:

- **Groq tutorial media** (`media/groq-key-tutorial.mp4`, `media/groq-key-poster.jpg`, `media/groq-key-tutorial.vtt`) show Groq's interface and branding and are **excluded from the content license**. See `media/NOTICE.md`.
- **Icons** (`img/icons/`) are from [game-icons.net](https://game-icons.net) under CC BY 3.0 and **stay under CC BY 3.0**; they are not relicensed. Authors are listed in `img/icons/CREDITS.md`.
- **WebLLM** (`js/vendor/webllm.js`) is under the Apache License 2.0 (`js/vendor/LICENSE-webllm.txt`). It is third-party code and keeps that license.
- **Fonts** (Fraunces, Figtree, Gentium Book Plus) are loaded from Google Fonts at run time under the SIL Open Font License 1.1.
- **Other third-party code** keeps its own license: the day and night switch (after Adam Argyle, [web.dev](https://web.dev/articles/building/a-theme-switch-component), Apache-2.0), the sun icon from [Feather Icons](https://feathericons.com) (MIT), easings from [Open Props](https://open-props.style) (MIT), and [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC), which the page loads from a CDN. Profile pictures are loaded from Wikimedia Commons, and each picture's author and license are shown on the site.
