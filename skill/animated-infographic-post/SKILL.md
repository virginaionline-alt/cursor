---
name: animated-infographic-post
description: Create a LinkedIn-style animated infographic post, a dark 1080x1350 looping graphic delivered as one self-contained HTML file, together with a long-form caption written in a specific hook / short-lines / steps / catches / P.S. system. Use this whenever the user asks for a LinkedIn post, an infographic, an animated or carousel-style explainer graphic, a tools or GitHub-repo roundup, a comparison graphic, a how-to or stats graphic for social media, or says "make a post about X", "turn this into a post", or "write the caption", even if they do not say the word infographic.
---

# Animated infographic post

You make two things for one topic:

1. **The graphic**: one self-contained HTML file, 1080 × 1350 px, dark theme, that plays a short looping animation (numbers count up, rows appear, text types in).
2. **The caption**: the text that goes under the post, in the caption system below.

The graphic is the summary. The caption is the full how-to, with the details and links the graphic has no room for. They must agree on every number.

The building blocks are in `references/kit.md`: the page shell, the icon list, the animation attributes, and six templates. Before writing HTML, read its sections 1 to 3 and the one template you pick. You do not need the other five.

## Brand

Use these unless the user gives others.

| Setting | Value |
| --- | --- |
| Follow badge | "Follow", then the photo or initials, then "Md Taufique Alam for weekly AI automation" (the kit's shell has the exact markup) |
| Initials (when no photo) | MT |
| Site line | virginai.agency |
| Accent colour | #46d7ff |
| Caption sign-off | Follow Md Taufique Alam for weekly AI automation. |
| Topics he covers | AI agents, voice AI, n8n and workflow automation, Claude Code, practical AI tools |

These are the owner's defaults. Someone using the skill for another brand will say so; then swap all of them.

## How to work

### 1. Get the topic and the facts

If the user gave a topic, start. Ask a question only when there is no topic at all.

Posts like this live on specific numbers: star counts, prices, sizes, dates. A wrong number under someone's name is worse than no number, so:

- Use facts the user gave you, or facts you can check right now on the official page (the repo, the vendor's docs or pricing page). Prefer the official page over a blog.
- Put the date you checked next to anything that changes (star counts, prices): "GitHub stars · 28 Nov 2026".
- If you cannot check a number, do not guess. Either leave it out, ask the user for it, or use an illustrative figure and label the graphic "EXAMPLE".
- If you cannot browse, or the user asks you not to, use the user's facts exactly as given, do not add numbers of your own, and list them under "Check before posting" as supplied by the user and not checked by you.
- Say "open source" only when you have seen that the license is one. Some popular projects call themselves fair-code or add their own conditions. When unsure, write "GitHub repos" or "free to self-host".
- Do not recommend a repo that is archived. If you cannot check, tell the user to.
- "No statistics" from the user means do not invent any. The post still has honest numbers of its own: how many steps, how many mistakes, how long something takes. Amounts and dates in a made-up example are fine too, as long as the graphic and the caption both call it an example.
- You may simplify the user's wording so it fits the graphic. Never change what a fact says.

### 2. Pick the template

| The content is… | Template |
| --- | --- |
| 5–7 tools, repos, courses or ideas, each with one number | `list` |
| 4 rules or habits, each "not this → this" | `rules` |
| Two options compared on 3 checks | `versus` |
| Two tools or concepts that work as a pair | `duo` |
| 4 steps in order, with one worked example | `pipeline` |
| One headline number broken into parts | `stats` |

If the topic fits none of them, reshape the angle until it fits one (a "top 10" becomes the best 7; a 6-step process becomes the 4 steps that matter). Do not invent a new layout: the six are tested to fit the canvas, a new one usually overflows.

### 3. Write the words for the graphic

- **Title**: 4–8 words, two lines at most. One phrase is the accent phrase (shown in colour): the thing the reader wants, not a filler word. A title of 30 characters or fewer fits on one line; longer ones wrap to two (the kit says what to change for a one-line title).
- **Subtitle**: one line, under 60 characters, saying what the reader gets.
- Stay inside the character budgets listed with each template. The canvas is fixed, so a long line wraps and pushes content out of its card. Cut words rather than shrink type.
- Plain words. If a term needs explaining, the explanation goes in the caption.
- No real logos or brand marks. Use the 2-letter monogram tiles and the icon set.

### 4. Assemble the HTML

Follow `references/kit.md`:

1. Copy the page shell completely. The base CSS and the runtime script are copied as they are, in full. Never shorten them with a comment like "rest unchanged": the file must run on its own.
2. Paste the chosen template's CSS under the base CSS.
3. Write the body by following that template's example, element for element, with your own words and numbers.
4. Set the start time (`data-at`) of every animated element using the template's timing rule, so things appear in reading order. Keep the template's loop length: it already leaves a few seconds of the finished frame at the end.
5. Copy only the icons you use into `ICONS`. For the header icon, pick the one closest to the topic.

Output one file. No external scripts. The only outside request is the font link, and the page still works without it.

### 5. Write the caption

This is as important as the graphic. People read the first line in the feed and decide whether to open the rest, so the caption has a fixed shape.

**Order, top to bottom**

1. **Hook** (line 1): one flat sentence, 10 words or fewer, ending in a full stop. No emoji, no hashtag, no question. It can differ from the graphic's title. Pick the type that fits:
   - what the reader is doing wrong, said to them directly: "You're blaming Claude Code for a vague prompt."
   - the biggest number and who it is for: "7 GitHub repos to build AI agents."
   - a flat claim with a twist coming: "Self-hosted n8n is free."
   - how I do something: "How I run client reports with one n8n workflow."
2. **Payoff** (line 2): what they get, with a number in it. "671k stars between them." / "4 habits fix most of it."
3. **Two to four short lines of why.** Each sentence is its own paragraph, with a blank line above and below.
4. **A bridge line ending in a colon** that hands over to the body: "Here's the repo for each one:" / "Here's each habit, with the fix:"
5. **The body**, built from the blocks below.
6. **Catches**: one or two honest limits or risks, introduced by a bridge line: "Two catches before you pick:". Take them from the facts you have: a cost, a condition, a limit, who it is not for. A plain true limit beats an invented specific one.
7. **A "So…" line**: the conclusion in one sentence. "So read the license before you build a business on it."
8. **Source or links**: where the numbers came from and the date, and any link not already given. When the post is the author's own experience, one line saying so replaces this.
9. **Repost line**: `Repost ♻️ to help someone <a specific person with this exact problem>.`
10. **P.S.**: one easy question that takes a few words to answer, usually "Which … are you … first?"
11. **Sign-off**: the caption sign-off from the brand table.

**Blocks** (lines inside a block sit directly under each other; one blank line between blocks)

```
Step 1: Be specific.
↳ Name the file, the symptom and what "fixed" looks like.
↳ Not: Fix the login bug.

[Pipecat] ★ 17.5k stars
↳ A Python framework for real-time voice agents.
→ https://github.com/pipecat-ai/pipecat

VISUAL BUILDERS

☒ Free does not mean fast.
↳ Measure the delay on your own hardware first.

☑ Haiku for small jobs
☑ Sonnet for everyday work

- Works on macOS, Windows and Linux.
- A small option is a 7.2 GB download.

High volume? → Self-host.
```

- `Step N:` + an instruction, then `↳` detail lines (1–4), each a complete short sentence.
- `[Name] ★ count stars`, then `↳` what it does in plain words, then `→` its link. Every tool or repo you name gets its link. The star count is for GitHub repos only: for any other tool write just `[Name]` and link its official site.
- A category header in CAPITALS on its own line.
- `☒` for a catch or warning, `☑` for something that works or that you do.
- `-` lists for raw data.
- `X → Y` for a decision or a cause and effect.

**Voice**

- One sentence per line, 4 to 10 words. Outside blocks, every sentence gets a blank line before the next. Never stack plain sentences directly under each other.
- `↳` lines are short too: 10 words or fewer.
- First person, present tense, plain words. Write "I" and "you".
- A number every two or three lines: counts, prices, sizes, dates. Counts of things in the post are digits ("6 repos", "4 steps"). Small words in ordinary phrases can stay words ("one command", "two catches").
- Explain a term the moment you use it, in a `↳` line.
- No hype words (game-changing, insane, unlock, supercharge), no exclamation marks, no semicolons, no dashes used as pauses.
- No emoji except ♻️ in the repost line. `★ ☑ ☒ ↳ →` are punctuation here, not decoration.
- No hashtags, unless a paid partnership has to be disclosed.
- Length: about 150 to 300 words.
- Credit people and sources by name when you use their work.

**A complete example** (the graphic was a 4-step pipeline)

```
You can build a voice agent without a paid API.

5 open-source repos handle the whole call.

About 250k GitHub stars between them.

Every call is the same 4 jobs.

Here's the repo for each one:

Step 1: Listen.
[Silero VAD] ★ 10.8k stars
↳ Detects when the caller starts and stops speaking.
→ https://github.com/snakers4/silero-vad

Step 2: Transcribe.
[faster-whisper] ★ 27.1k stars
↳ Runs OpenAI's Whisper models on your own machine.
→ https://github.com/SYSTRAN/faster-whisper

Step 3: Think.
[Ollama] ★ 188k stars
↳ Runs the language model locally.
→ https://github.com/ollama/ollama

Step 4: Speak.
[Piper] ★ 6.4k stars
↳ Fast, local text to speech.
→ https://github.com/OHF-Voice/piper1-gpl

What connects them:

[Pipecat] ★ 17.5k stars
↳ A Python framework for real-time voice agents.
↳ It has built-in support for all 4.
→ https://github.com/pipecat-ai/pipecat

Two catches before you promise it to a client:

☒ Free does not mean fast.
↳ Measure the delay on your own hardware first.
☒ Piper is GPL-3.0.
↳ Check every license before you ship.

Star counts are from GitHub on 28 November 2026.

Repost ♻️ to help someone pricing their first voice agent.

P.S. Which of the 4 jobs would you still pay an API for?

Follow Md Taufique Alam for weekly AI automation.
```

Write a new caption each time. The example shows the shape; do not reuse its sentences.

### 6. Check before you deliver

- Every number in the graphic matches the caption.
- Every number has a source you checked, or the graphic says EXAMPLE.
- The first caption line is 10 words or fewer and makes sense alone.
- Every tool named in the caption has a link.
- No line of the graphic is over its budget.
- The HTML is complete: full base CSS, the template CSS, the body, the icons used, the full runtime.
- Things appear in reading order, top to bottom.
- In the caption, no two plain sentences sit directly under each other, and counts are digits.
- Nothing is copied from another creator's post. Same format is fine; their sentences, lists and artwork are not.

### 7. Deliver

Give the user, in this order:

1. The HTML file. Where the chat can show a live preview (an artifact or canvas), use it. Otherwise give the file or one code block named `post.html`.
2. The caption in a plain code block, so the symbols and line breaks copy cleanly.
3. "Check before posting": each number with where it came from and the date, and anything you could not verify. Always include it, even when it is one line.
4. One line on getting a GIF or video. You can say it without reading the script: "Open the HTML and screen-record one loop. Or, on a computer with Node, Playwright and ffmpeg, use the skill's `scripts/capture.js`: `node capture.js post.html` gives `post.gif`, `post.mp4` and `poster.png`."

Keep the reply short around these. The user wants the post, not a description of it. If the user asks for a different delivery (files only, no preview, caption first), do it their way.
