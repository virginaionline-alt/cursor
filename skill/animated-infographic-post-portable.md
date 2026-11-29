<!--
HOW TO USE THIS FILE IN ANY AI CHAT
1. Upload this file (or paste all of it) into the chat.
2. Then write: "Follow this skill. Topic: <your topic>."
   Add any facts, numbers or links you want used.

This file has three parts:
  PART 1  Instructions (read all of it)
  PART 2  The Kit: page shell, icons, animation attributes, six templates
          (read sections 1 to 3, then only the template you choose)
  PART 3  capture.js, an optional script that turns the HTML into a GIF
-->

# PART 1: Instructions

## Animated infographic post

You make two things for one topic:

1. **The graphic**: one self-contained HTML file, 1080 × 1350 px, dark theme, that plays a short looping animation (numbers count up, rows appear, text types in).
2. **The caption**: the text that goes under the post, in the caption system below.

The graphic is the summary. The caption is the full how-to, with the details and links the graphic has no room for. They must agree on every number.

The building blocks are in the Kit (Part 2 of this file): the page shell, the icon list, the animation attributes, and six templates. Before writing HTML, read its sections 1 to 3 and the one template you pick. You do not need the other five.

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

Follow the Kit (Part 2 of this file):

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
4. One line on getting a GIF or video. You can say it without reading the script: "Open the HTML and screen-record one loop. Or, on a computer with Node, Playwright and ffmpeg, use the capture.js script from Part 3 of this file: `node capture.js post.html` gives `post.gif`, `post.mp4` and `poster.png`."

Keep the reply short around these. The user wants the post, not a description of it. If the user asks for a different delivery (files only, no preview, caption first), do it their way.

---

# PART 2: The Kit

Everything a post is assembled from. The page is 1080 × 1350 px. Copy the
shell, paste in one template's CSS and body, replace the words, and set the
timings.

## Contents

1. Page shell
2. Icons
3. Animation attributes
4. Templates: list, rules, versus, duo, pipeline, stats

## 1. Page shell

Copy this file as the starting point of every post. Replace the UPPERCASE
placeholders. The BASE css and the RUNTIME script must be copied exactly and
completely: the animation stops working if any part is shortened. Line
breaks inside them do not matter.

- `DURATION_MS`: loop length. Use the value given with the template.
- `tpl-TEMPLATE`: the template name, for example `tpl-list`.
- `--accent`: the brand highlight colour.
- Title: wrap ONE phrase in `<em>`; it is shown in the accent colour and never breaks across lines, so keep it under 18 characters.
- A title of 30 characters or fewer fits on one line: then add `--content-top:204px` to the inline style of the `.canvas` div (next to `--accent`) so the body moves up. A longer title wraps to two lines: leave the default. Never let it reach three.
- Optional tag (`hd-chip`): it places itself at the right of the subtitle line. When you use it, keep the subtitle under 45 characters so the two do not meet.
- Footer photo: use `<img src="PHOTO_URL" alt="">` in place of the initials span when a photo URL or data URI is available.

```html
<!doctype html>
<html lang="en" data-duration="DURATION_MS">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>POST TITLE</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap" rel="stylesheet">
<style>
/* ===== BASE: copy unchanged ===== */
:root{--bg: #06070a;--panel: #0d0f15;--panel-2: #141821;--line: rgba(255,255,255,0.1);--line-2: rgba(255,255,255,0.17);--ink: #f5f7fb;--ink-2: #a9b1bf;--ink-3: #6e7686;--accent: #46d7ff;--accent-ink: #04202a;--sky: #6cc7ff;--mint: #5be3a4;--violet: #b59cff;--amber: #ffb651;--rose: #ff7d93;--lime: #cdee5b;--ok: #5be3a4;--bad: #ff6b7e;--display: 'Bricolage Grotesque','Geist',system-ui,sans-serif;--body: 'Geist',system-ui,sans-serif;--mono: 'Geist Mono',ui-monospace,monospace}
*{box-sizing: border-box}
html,body{margin: 0;background: #000}
body{display: grid;justify-content: center}
.canvas{position: relative;width: 1080px;height: 1350px;overflow: hidden;background: var(--bg);color: var(--ink);font-family: var(--body);font-size: 24px;line-height: 1.3;-webkit-font-smoothing: antialiased;font-variant-numeric: tabular-nums}
.bg{position: absolute;inset: 0;background: radial-gradient(760px 420px at 88% -6%,color-mix(in srgb,var(--accent) 20%,transparent),transparent 72%),radial-gradient(620px 420px at 0% 104%,color-mix(in srgb,var(--violet) 10%,transparent),transparent 70%)}
.bg::after{content: '';position: absolute;inset: 0;background-image: linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px);background-size: 54px 54px;background-position: 27px 27px}
.hd{position: absolute;left: 56px;right: 56px;top: 52px;display: flex;gap: 24px;align-items: flex-start}
.glyph{flex: none;width: 86px;height: 86px;margin-top: 4px;border-radius: 23px;display: grid;place-items: center;color: var(--accent);background: linear-gradient(155deg,#1a2331,#0b0e14);border: 1px solid var(--line-2);box-shadow: 0 0 46px -10px color-mix(in srgb,var(--accent) 70%,transparent),inset 0 1px 0 rgba(255,255,255,0.12)}
.glyph svg{width: 46px;height: 46px}
.hd-text{flex: 1;min-width: 0}
h1{margin: 0;font-family: var(--display);font-weight: 760;font-size: var(--title-size,60px);line-height: 1.03;letter-spacing: -0.022em}
h1 em{font-style: normal;color: var(--accent);white-space: nowrap}
.sub{margin: 13px 0 0;font-size: 27px;line-height: 1.25;color: var(--ink-2)}
.sub b{color: var(--ink);font-weight: 600}
.hd-chip{position: absolute;right: 56px;top: var(--chip-top,calc(var(--content-top,262px) - 66px));display: flex;align-items: center;gap: 10px;height: 42px;padding: 0 18px;border-radius: 999px;border: 1px solid var(--line-2);background: rgba(13,15,21,0.9);font-family: var(--mono);font-size: 17px;letter-spacing: 0.14em;color: var(--ink)}
.hd-chip i{width: 9px;height: 9px;border-radius: 50%;background: var(--mint);box-shadow: 0 0 12px var(--mint)}
.content{position: absolute;left: 56px;right: 56px;top: var(--content-top,262px);bottom: 172px}
.ft{position: absolute;left: 0;right: 0;bottom: 22px;display: flex;flex-direction: column;align-items: center;gap: 12px}
.follow{display: flex;align-items: center;gap: 13px;height: 66px;padding: 0 30px 0 28px;border-radius: 999px;border: 2px solid rgba(255,255,255,0.86);background: rgba(6,7,10,0.82);font-family: var(--display);font-weight: 600;font-size: 25px;letter-spacing: -0.005em}
.follow img,.follow .initials{width: 46px;height: 46px;border-radius: 50%;object-fit: cover;border: 2px solid var(--accent)}
.follow .initials{display: grid;place-items: center;background: var(--accent);color: var(--accent-ink);font-size: 19px}
.site{font-family: var(--mono);font-size: 16px;letter-spacing: 0.16em;color: var(--ink-3)}
.card{position: relative;border-radius: 26px;border: 1px solid var(--line);background: linear-gradient(180deg,rgba(20,24,33,0.92),rgba(11,13,18,0.92));box-shadow: inset 0 1px 0 rgba(255,255,255,0.05)}
.label{font-family: var(--mono);font-size: 17px;letter-spacing: 0.17em;text-transform: uppercase;color: var(--ink-2)}
.num{display: grid;place-items: center;flex: none;width: 46px;height: 46px;border-radius: 13px;background: var(--c,var(--accent));color: #071018;font-family: var(--display);font-weight: 760;font-size: 26px}
.tile{display: grid;place-items: center;flex: none;width: 56px;height: 56px;border-radius: 16px;color: var(--c,var(--accent));background: color-mix(in srgb,var(--c,var(--accent)) 14%,#0c0f15);border: 1px solid color-mix(in srgb,var(--c,var(--accent)) 38%,transparent)}
.tile svg{width: 30px;height: 30px}
.mark{padding: 0 0.14em;border-radius: 0.16em;-webkit-box-decoration-break: clone;box-decoration-break: clone;color: var(--accent-ink);background: linear-gradient(var(--accent),var(--accent)) no-repeat left center / calc(var(--p,1) * 100%) 100%}
.mark[data-at]{color: color-mix(in srgb,var(--accent-ink) calc(var(--p,1) * 100%),var(--ink))}
.c-sky{--c: var(--sky)}
.c-mint{--c: var(--mint)}
.c-violet{--c: var(--violet)}
.c-amber{--c: var(--amber)}
.c-rose{--c: var(--rose)}
.c-lime{--c: var(--lime)}
.c-accent{--c: var(--accent)}
[data-a~='fade']{opacity: var(--p,1)}
[data-a~='fadeout']{opacity: calc(1 - var(--p,1))}
[data-a~='rise']{opacity: var(--p,1);transform: translateY(calc((1 - var(--p,1)) * 26px))}
[data-a~='pop']{opacity: clamp(0,calc(var(--p,1) * 3),1);transform: scale(calc(0.82 + 0.18 * var(--p,1)))}
[data-a~='bar']{width: calc(var(--p,1) * var(--w,100%))}
[data-a~='wipe']{clip-path: inset(0 calc((1 - var(--p,1)) * 100%) 0 0)}
[data-a~='draw']{stroke-dasharray: 1;stroke-dashoffset: calc(1 - var(--p,1))}
[data-spot]{border-color: color-mix(in srgb,var(--c,var(--accent)) calc(var(--s,0) * 100%),var(--line));box-shadow: inset 0 1px 0 rgba(255,255,255,0.05),0 0 calc(var(--s,0) * 44px) calc(var(--s,0) * -6px) color-mix(in srgb,var(--c,var(--accent)) 75%,transparent)}
/* ===== TEMPLATE CSS: paste the CSS block of the template you chose ===== */
</style>
</head>
<body>
<div class="canvas tpl-TEMPLATE" style="--accent:#46d7ff">
<div class="bg"></div>
<header class="hd">
<div class="glyph"><i data-icon="ICON_NAME"></i></div>
<div class="hd-text">
<h1>Plain words <em>accent phrase</em></h1>
<p class="sub">One line that says what the reader gets.</p>
</div>
</header>
<!-- optional tag, shown top right on the subtitle line: <div class="hd-chip"><i></i>EXAMPLE CALL</div> -->
<main class="content">
<!-- TEMPLATE BODY goes here -->
</main>
<footer class="ft">
<div class="follow"><span>Follow</span><span class="initials">MT</span><span>Md Taufique Alam for weekly AI automation</span></div>
<div class="site">virginai.agency</div>
</footer>
</div>
<script>
/* ===== ICONS: keep only the ones you use ===== */
const ICONS = {
ICON_ENTRIES
};
document.querySelectorAll('[data-icon]').forEach((el) => {
const t = document.createElement('template');
t.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[el.dataset.icon] || '') + '</svg>';
el.replaceWith(t.content.firstChild);
});
/* ===== RUNTIME: copy unchanged ===== */
(function () {
const ease = {
linear: (x) => x,
out: (x) => 1 - Math.pow(1 - x, 3),
inout: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
back: (x) => {
const c1 = 1.70158;
const c3 = c1 + 1;
return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
},
};
const clamp = (x) => Math.max(0, Math.min(1, x));
const root = document.documentElement;
const DURATION = Number(root.dataset.duration || 8000);
const OUTRO = Number(root.dataset.outro || 450);
function format(value, fmt) {
if (fmt === 'dec1') return value.toFixed(1);
if (fmt === 'dec2') return value.toFixed(2);
return Math.round(value).toLocaleString('en-US');
}
const items = [...document.querySelectorAll('[data-at]')].map((el) => {
const item = {
el,
at: Number(el.dataset.at),
dur: Number(el.dataset.dur || 600),
ease: ease[el.dataset.ease || 'out'] || ease.out,
};
if (el.dataset.countTo !== undefined) {
item.count = {
from: Number(el.dataset.countFrom || 0),
to: Number(el.dataset.countTo),
fmt: el.dataset.fmt || 'int',
};
}
if (el.dataset.type !== undefined) {
const text = el.dataset.type;
const shown = document.createElement('span');
const hidden = document.createElement('span');
hidden.style.opacity = '0';
el.textContent = '';
el.append(shown, hidden);
item.type = { text, shown, hidden };
}
return item;
});
const spots = [...document.querySelectorAll('[data-spot]')].map((el) => {
const [at, dur] = el.dataset.spot.split(',').map(Number);
return { el, at, dur: dur || 900 };
});
window.renderAt = function renderAt(ms) {
const t = ((ms % DURATION) + DURATION) % DURATION;
const k = t > DURATION - OUTRO ? 1 - ease.inout((t - (DURATION - OUTRO)) / OUTRO) : 1;
for (const item of items) {
const raw = clamp((t - item.at) / item.dur);
const p = item.ease(raw) * k;
item.el.style.setProperty('--p', p.toFixed(4));
if (item.count) {
const c = item.count;
item.el.textContent = format(c.from + (c.to - c.from) * clamp(p), c.fmt);
}
if (item.type) {
const n = Math.round(item.type.text.length * raw * k);
item.type.shown.textContent = item.type.text.slice(0, n);
item.type.hidden.textContent = item.type.text.slice(n);
}
}
for (const spot of spots) {
const x = (t - spot.at) / spot.dur;
const s = x <= 0 || x >= 1 ? 0 : Math.pow(Math.sin(Math.PI * x), 0.6) * k;
spot.el.style.setProperty('--s', s.toFixed(4));
}
};
window.__duration = DURATION;
window.__holdTime = DURATION - OUTRO - 60;
if (!root.dataset.capture) {
const canvas = document.querySelector('.canvas');
const fit = () => {
canvas.style.zoom = Math.min(window.innerWidth / 1080, window.innerHeight / 1350, 1);
};
fit();
window.addEventListener('resize', fit);
const start = performance.now();
const tick = (now) => {
window.renderAt(now - start);
requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
} else {
window.renderAt(0);
}
})();
</script>
</body>
</html>
```

## 2. Icons

Use an icon by name: `<i data-icon="mic"></i>`. The page script swaps it for
the drawing. Available names: check, x, arrow, mic, timer, zap, bot, user, headset, layers, search, lock, doc, action, book, message, shield, target, wave, route, gauge, database, list, moon, heart, flask, bars, tag, send, progress, done, star, code, laptop, flow, speaker, ear, mail, calendar, coin, chart, link, globe, spark.

The lines below are entries for the `ICONS` object that is already in the
shell. Copy the lines for the icons you use over `ICON_ENTRIES`. The
`const ICONS = {` and the closing `};` are in the shell already.

```js
check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
x: '<path d="M6 6l12 12M18 6L6 18"/>',
arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/>',
timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2.5M9.5 2.8h5"/>',
zap: '<path d="M13 2.5L4.5 13.5H11L10 21.5l8.5-11.5H12z"/>',
bot: '<rect x="4" y="8" width="16" height="12" rx="3.2"/><path d="M12 8V4.6M9 13.3v1.6M15 13.3v1.6M2 13v3M22 13v3"/><circle cx="12" cy="3.6" r="1.1"/>',
user: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.2-4 4.3-6 8-6s6.8 2 8 6"/>',
headset: '<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="2.8" y="13" width="4.4" height="7" rx="2"/><rect x="16.8" y="13" width="4.4" height="7" rx="2"/>',
layers: '<path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
doc: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h6M9 17h6"/>',
action: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M10 8.3l5.6 3.7-5.6 3.7z"/>',
book: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8.5h6"/>',
message: '<path d="M4 5h16v11H9.5L4 20z"/>',
shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
wave: '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>',
route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.5"/>',
gauge: '<path d="M4 17a8.5 8.5 0 1 1 16 0M12 14.5l4-5.5"/><circle cx="12" cy="14.5" r="1.3"/>',
database: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
heart: '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/>',
flask: '<path d="M9 3h6M10 3v6l-5 9.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>',
bars: '<path d="M5 20V11M12 20V4M19 20v-6"/>',
tag: '<path d="M3.5 12V4.5H11l9.5 9.5-7.5 7.5z"/><circle cx="8" cy="9" r="1.4"/>',
send: '<path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
progress: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.5"/>',
star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>',
code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
laptop: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19.5h20"/>',
flow: '<rect x="3" y="4" width="7" height="6" rx="1.8"/><rect x="14" y="14" width="7" height="6" rx="1.8"/><path d="M10 7h4.5a2 2 0 0 1 2 2v5"/>',
speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>',
ear: '<path d="M7 9.5a5.5 5.5 0 0 1 11 0c0 3-2.5 3.6-2.5 6.3a3.2 3.2 0 0 1-6 1.6"/><path d="M10.2 10.5a2.3 2.3 0 0 1 4.6-.5c0 1.2-1 1.8-1.6 2.6"/>',
mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
coin: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15 9.3c-.6-.9-1.7-1.4-3-1.4-1.7 0-2.9.8-2.9 2.1 0 2.9 5.9 1.3 5.9 4.2 0 1.3-1.3 2.1-3 2.1-1.4 0-2.5-.5-3.1-1.5"/>',
chart: '<path d="M4 4v16h16"/><path d="M7.5 15l3.5-4 3 2.5L19 8"/>',
link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
spark: '<path d="M12 2.5l2.3 6.6 6.7 2.4-6.7 2.4L12 20.5l-2.3-6.6L3 11.5l6.7-2.4z"/><path d="M19 17.5v4M17 19.5h4"/>',
```

## 3. Animation attributes

Nothing is animated with CSS keyframes. Each animated element carries a start
time, and the runtime computes every frame from the clock, which is what makes
the loop exportable frame by frame.

| Attribute | Effect |
| --- | --- |
| `data-a="rise" data-at="600" data-dur="450"` | Fades in while moving up. `data-at` is the start in ms. |
| `data-a="fade"` | Fades in. |
| `data-a="pop" data-ease="back"` | Scales in with a small overshoot. Use for chips, ticks, tags. |
| `data-a="bar" style="--w:62%"` | Grows to the given width. |
| `data-a="fadeout"` | Fades out (used to swap one label for another). |
| `data-count-to="212"` (with `data-at`, `data-dur`) | Counts up to the number. Add `data-fmt="dec1"` or `"dec2"` for decimals. |
| `data-type="Full sentence."` (with `data-at`, `data-dur`, `data-ease="linear"`) | Types the text. Put the same text inside the element too. |
| `class="mark" data-at="5200" data-dur="520"` | A highlight that wipes in behind the words. |
| `data-spot="400,1020"` | A border glow that pulses once: start, length. |

Rules of thumb: reveal things in reading order, top to bottom. Use each
template's loop length as given: it already leaves a few seconds of the
finished frame before the loop restarts. Elements without `data-at` are
always visible, which is right for card frames, labels and headings.

Colours for rows and tiles: add class `c-sky`, `c-mint`, `c-violet`,
`c-amber`, `c-rose` or `c-lime`.

## 4. Templates

### Template: list

**Use for:** A ranked list of 5 to 7 tools, repos, courses or ideas, each with one number.

**Loop length:** `data-duration="9800"`

- One row per item. Row i (from 0) starts at 400 + i × 520 ms: the wrapper rises, the number counts and the bar grows 100 ms later, and the row border pulses via data-spot="start,1020".
- Bar width: --w is the item value as a percent of the largest value.
- The example shows 3 rows; write all of yours the same way. More than 7 rows will not fit.
- The total at the bottom counts over the whole reveal (data-dur = rows × 520 + 500).
- A value with a decimal (27.1) needs data-fmt="dec1" on its number; whole values (114) take no data-fmt. The total follows the same rule.
- Monogram tile: 2 letters of the name. Do not draw real logos.
- Budgets: name ≤ 16 characters, tag ≤ 8, text ≤ 46.

CSS (paste into the shell's style block):

```css
.tpl-list .content{display: flex;flex-direction: column;gap: 12px}
.li-rows{flex: 1;display: grid;grid-auto-rows: 1fr;gap: 12px;min-height: 0}
.li-row{display: grid;grid-template-columns: 34px 60px 1fr 196px;gap: 16px;align-items: center;padding: 0 24px 0 20px;border-radius: 22px;border: 1.5px solid var(--line);background: linear-gradient(180deg,rgba(20,24,33,0.92),rgba(11,13,18,0.92))}
.li-rank{font-family: var(--mono);font-size: 19px;color: var(--ink-3)}
.li-mono{display: grid;place-items: center;width: 60px;height: 60px;border-radius: 17px;background: color-mix(in srgb,var(--c) 18%,#0c0f15);border: 1px solid color-mix(in srgb,var(--c) 45%,transparent);color: var(--c);font-family: var(--display);font-weight: 780;font-size: 25px;letter-spacing: -0.03em}
.li-top{display: flex;align-items: center;gap: 12px}
.li-name{font-family: var(--display);font-weight: 730;font-size: 31px;line-height: 1.1;letter-spacing: -0.015em}
.li-tag{height: 26px;padding: 0 10px;display: grid;place-items: center;border-radius: 8px;border: 1px solid color-mix(in srgb,var(--c) 45%,transparent);color: var(--c);font-family: var(--mono);font-size: 13.5px;letter-spacing: 0.12em}
.li-text{margin-top: 5px;font-size: 21px;line-height: 1.22;color: var(--ink-2)}
.li-val{display: flex;flex-direction: column;align-items: flex-end;gap: 10px}
.li-num{display: flex;align-items: center;gap: 8px;font-family: var(--mono);font-weight: 500;font-size: 28px}
.li-num svg{width: 22px;height: 22px;color: var(--amber);fill: var(--amber)}
.li-num small{margin-left: -6px;font-size: 28px}
.li-bar{width: 100%;height: 8px;border-radius: 4px;background: #1b1f29}
.li-bar i{display: block;height: 100%;border-radius: 4px;background: linear-gradient(90deg,color-mix(in srgb,var(--c) 55%,#0b0d12),var(--c))}
.li-sum{display: flex;align-items: center;gap: 18px;height: 74px;padding: 0 26px;flex: none}
.li-sum .n{display: flex;align-items: center;gap: 10px;font-family: var(--display);font-weight: 780;font-size: 40px;letter-spacing: -0.02em;color: var(--accent)}
.li-sum .n svg{width: 28px;height: 28px;fill: var(--accent)}
.li-sum .n small{margin-left: -8px;font-size: 40px}
.li-sum .src{margin-left: auto;text-align: right}
```

Example body (title of this example: "7 GitHub repos to build AI agents"):

```html
<div class="li-rows"><div data-a="rise" data-at="400" data-dur="450">
<div class="li-row c-rose" style="height:100%" data-spot="400,1020">
<div class="li-rank">01</div>
<div class="li-mono">n8</div>
<div>
<div class="li-top"><div class="li-name">n8n</div><div class="li-tag">VISUAL</div></div>
<div class="li-text">Visual workflow automation with native AI.</div>
</div>
<div class="li-val">
<div class="li-num"><i data-icon="star"></i><span data-at="500" data-dur="750" data-count-to="212" data-fmt="int">212</span><small>k</small></div>
<div class="li-bar"><i style="--w:100%" data-a="bar" data-at="500" data-dur="750"></i></div>
</div>
</div>
</div><div data-a="rise" data-at="920" data-dur="450">
<div class="li-row c-sky" style="height:100%" data-spot="920,1020">
<div class="li-rank">02</div>
<div class="li-mono">Di</div>
<div>
<div class="li-top"><div class="li-name">Dify</div><div class="li-tag">VISUAL</div></div>
<div class="li-text">Agentic workflows and RAG in one workspace.</div>
</div>
<div class="li-val">
<div class="li-num"><i data-icon="star"></i><span data-at="1020" data-dur="750" data-count-to="162" data-fmt="int">162</span><small>k</small></div>
<div class="li-bar"><i style="--w:76.41509433962264%" data-a="bar" data-at="1020" data-dur="750"></i></div>
</div>
</div>
</div><div data-a="rise" data-at="1440" data-dur="450">
<div class="li-row c-violet" style="height:100%" data-spot="1440,1020">
<div class="li-rank">03</div>
<div class="li-mono">Lf</div>
<div>
<div class="li-top"><div class="li-name">Langflow</div><div class="li-tag">VISUAL</div></div>
<div class="li-text">Build and deploy AI agents and workflows.</div>
</div>
<div class="li-val">
<div class="li-num"><i data-icon="star"></i><span data-at="1540" data-dur="750" data-count-to="157" data-fmt="int">157</span><small>k</small></div>
<div class="li-bar"><i style="--w:74.05660377358491%" data-a="bar" data-at="1540" data-dur="750"></i></div>
</div>
</div>
</div></div>
<section class="card li-sum">
<div class="label">Combined</div>
<div class="n"><i data-icon="star"></i><span data-at="400" data-dur="2060" data-ease="inout" data-count-to="531" data-fmt="int">531</span><small>k</small></div>
<div class="label src">GitHub stars · 28 Nov 2026</div>
</section>
```

### Template: rules

**Use for:** Exactly 4 rules or habits, each with a weak version struck out and a better version typed in.

**Loop length:** `data-duration="10800"`

- Row i (counting from 0) starts at 400 + i × 1900 ms. Inside a row: left side rises at +0, the weak line fades in at +300, the strike draws at +800, the tick pops at +1050, the better line types from +1100.
- The rail on the left starts at 400 ms and fills over rows × 1900 ms.
- Typing time for the better line: 650 ms for a short line, up to 900 ms for a long one.
- The example shows 2 rows; write 4.
- Budgets: name ≤ 12 characters, text ≤ 55, weak line ≤ 50, better line ≤ 85.

CSS (paste into the shell's style block):

```css
.tpl-rules .content{display: grid;grid-auto-rows: 1fr;gap: 16px}
.ru-rail{position: absolute;left: 22px;top: 30px;bottom: 30px;width: 2px;background: var(--line)}
.ru-rail i{display: block;width: 100%;height: calc(var(--p,1) * 100%);background: linear-gradient(var(--accent),var(--mint));box-shadow: 0 0 14px var(--accent)}
.ru-row{position: relative;display: grid;grid-template-columns: 46px 1fr;gap: 18px;align-items: center;min-height: 0}
.ru-row .num{box-shadow: 0 0 0 7px var(--bg)}
.ru-card{height: 100%;display: grid;grid-template-columns: 286px 1fr;gap: 24px;align-items: center;padding: 20px 22px 20px 26px;border-radius: 24px;border: 1.5px solid var(--line);background: linear-gradient(180deg,rgba(20,24,33,0.92),rgba(11,13,18,0.92))}
.ru-card .head{display: flex;align-items: center;gap: 14px}
.ru-card .name{font-family: var(--display);font-weight: 720;font-size: 32px;letter-spacing: -0.01em}
.ru-card .text{margin-top: 12px;font-size: 22px;line-height: 1.27;color: var(--ink-2)}
.ru-say{align-self: stretch;display: flex;flex-direction: column;justify-content: center;gap: 12px;padding: 14px 20px;border-radius: 18px;border: 1px solid var(--line);background: #090b10}
.ru-say .where{font-family: var(--mono);font-size: 14px;letter-spacing: 0.16em;color: var(--ink-3)}
.ru-line{display: grid;grid-template-columns: 30px 1fr;gap: 12px;align-items: start;font-size: 23px;line-height: 1.26}
.ru-line .ic{display: grid;place-items: center;width: 30px;height: 30px;border-radius: 50%}
.ru-line .ic svg{width: 18px;height: 18px;stroke-width: 3}
.ru-line.bad .ic{background: color-mix(in srgb,var(--bad) 20%,transparent);color: var(--bad)}
.ru-line.good .ic{background: var(--ok);color: #071018}
.ru-line.bad .t span{color: var(--ink-2);background: linear-gradient(var(--bad),var(--bad)) no-repeat left 58% / calc(var(--p,1) * 100%) 2px}
.ru-line.good .t{color: var(--ink);font-weight: 500}
```

Example body (title of this example: "Stop writing vague prompts in Claude Code"):

```html
<div class="ru-rail"><i data-at="400" data-dur="3800" data-ease="linear"></i></div><div class="ru-row c-sky">
<div class="num" data-a="pop" data-at="400" data-dur="420" data-ease="back">1</div>
<div class="ru-card" data-spot="400,1900">
<div data-a="rise" data-at="400" data-dur="480">
<div class="head"><div class="tile"><i data-icon="target"></i></div><div class="name">Be specific</div></div>
<div class="text">Name the file, the symptom and what fixed looks like.</div>
</div>
<div class="ru-say">
<div class="where">THE PROMPT</div>
<div class="ru-line bad" data-a="fade" data-at="700" data-dur="380">
<div class="ic"><i data-icon="x"></i></div>
<div class="t"><span data-at="1200" data-dur="420">Fix the login bug.</span></div>
</div>
<div class="ru-line good">
<div class="ic" data-a="pop" data-at="1450" data-dur="380" data-ease="back"><i data-icon="check"></i></div>
<div class="t" data-at="1500" data-dur="650" data-ease="linear" data-type="Login returns 401 for valid users. Check auth.ts. Fixed = the login test passes.">Login returns 401 for valid users. Check auth.ts. Fixed = the login test passes.</div>
</div>
</div>
</div>
</div><div class="ru-row c-mint">
<div class="num" data-a="pop" data-at="2300" data-dur="420" data-ease="back">2</div>
<div class="ru-card" data-spot="2300,1900">
<div data-a="rise" data-at="2300" data-dur="480">
<div class="head"><div class="tile"><i data-icon="shield"></i></div><div class="name">Add a check</div></div>
<div class="text">Tell it what to run, and ask to see the output.</div>
</div>
<div class="ru-say">
<div class="where">THE PROMPT</div>
<div class="ru-line bad" data-a="fade" data-at="2600" data-dur="380">
<div class="ic"><i data-icon="x"></i></div>
<div class="t"><span data-at="3100" data-dur="420">Make sure it works.</span></div>
</div>
<div class="ru-line good">
<div class="ic" data-a="pop" data-at="3350" data-dur="380" data-ease="back"><i data-icon="check"></i></div>
<div class="t" data-at="3400" data-dur="650" data-ease="linear" data-type="Run the auth tests after, and keep going until they pass.">Run the auth tests after, and keep going until they pass.</div>
</div>
</div>
</div>
</div>
```

### Template: versus

**Use for:** Two options compared on exactly 3 checks, then a "how to choose" row and a one-line verdict.

**Loop length:** `data-duration="10500"`

- Row i (counting from 0) starts at 500 + i × 1500 ms. The winning cell gets class "win" and style="--win:1"; its border lights at +850 and the BETTER FIT tag pops at +950. The other cell keeps --win:0 and an empty "meh" div.
- After the rows: the choose row rises 200 ms after the last row slot ends, its chips pop one by one, and the verdict highlights wipe in 1500 ms later.
- The example shows 2 rows; write 3.
- Be fair: each side should win at least one check, or say why it cannot.
- Budgets: check name ≤ 11 characters, question ≤ 42, cell text ≤ 62, chip ≤ 28, verdict ≤ 70.

CSS (paste into the shell's style block):

```css
.tpl-versus .content{display: grid;grid-template-rows: 66px repeat(3,1fr) 148px 112px;gap: 14px}
.vs-grid{display: grid;grid-template-columns: 292px 1fr 1fr;gap: 14px;min-height: 0}
.vs-head .label{align-self: center;padding-left: 6px}
.vs-side{display: flex;align-items: center;gap: 14px;padding: 0 18px;border-radius: 20px;border: 1px solid color-mix(in srgb,var(--c) 45%,transparent);background: color-mix(in srgb,var(--c) 9%,#0c0f15);font-family: var(--display);font-weight: 700;font-size: 30px}
.vs-side .tile{width: 44px;height: 44px;border-radius: 13px}
.vs-side .tile svg{width: 25px;height: 25px}
.vs-check{display: flex;flex-direction: column;justify-content: center;padding: 0 6px}
.vs-check .top{display: flex;align-items: center;gap: 14px}
.vs-check .name{font-family: var(--display);font-weight: 720;font-size: 33px;letter-spacing: -0.01em}
.vs-check .q{margin-top: 10px;font-size: 21px;line-height: 1.28;color: var(--ink-2)}
.vs-cell{height: 100%;padding: 20px 22px;display: flex;flex-direction: column;border-radius: 22px;border: 1.5px solid color-mix(in srgb,var(--c) calc(var(--p,1) * var(--win,0) * 100%),var(--line));background: linear-gradient(180deg,rgba(20,24,33,0.92),rgba(11,13,18,0.92));box-shadow: 0 0 calc(var(--p,1) * var(--win,0) * 46px) -10px var(--c)}
.vs-cell .txt{font-size: 24px;line-height: 1.24;color: var(--ink-2)}
.vs-cell.win .txt{color: var(--ink);font-weight: 500}
.vs-cell .fit{margin-top: auto;display: inline-flex;align-self: flex-start;align-items: center;gap: 8px;height: 34px;padding: 0 14px 0 10px;border-radius: 999px;background: var(--c);color: #071018;font-family: var(--mono);font-weight: 600;font-size: 15px;letter-spacing: 0.1em}
.vs-cell .fit svg{width: 18px;height: 18px;stroke-width: 3}
.vs-cell .meh{margin-top: auto;font-family: var(--mono);font-size: 15px;letter-spacing: 0.1em;color: var(--ink-3)}
.vs-pilot{display: grid;grid-template-columns: 292px 1fr;gap: 14px;align-items: center;padding: 0 24px 0 22px}
.vs-pilot .name{font-family: var(--display);font-weight: 720;font-size: 33px}
.vs-pilot .top{display: flex;align-items: center;gap: 14px}
.vs-pilot .q{margin-top: 8px;font-size: 21px;line-height: 1.25;color: var(--ink-2)}
.vs-pilot .chips{display: flex;flex-wrap: wrap;gap: 10px}
.vs-chip{display: flex;align-items: center;gap: 9px;height: 46px;padding: 0 18px 0 12px;border-radius: 999px;border: 1px solid var(--line-2);background: #0b0d12;font-size: 22px;font-weight: 500}
.vs-chip svg{width: 22px;height: 22px;padding: 3px;border-radius: 50%;background: var(--mint);color: #071018;stroke-width: 3.2}
.vs-verdict{display: flex;align-items: center;gap: 26px;padding: 0 30px}
.vs-verdict .label{flex: none;width: 110px;line-height: 1.5}
.vs-verdict p{margin: 0;font-family: var(--display);font-weight: 740;font-size: 35px;line-height: 1.22;letter-spacing: -0.015em}
```

Example body (title of this example: "n8n: cloud or self-hosted?"):

```html
<div class="vs-grid vs-head">
<div class="label">The check</div>
<div class="vs-side c-sky"><div class="tile"><i data-icon="zap"></i></div>n8n Cloud</div><div class="vs-side c-mint"><div class="tile"><i data-icon="database"></i></div>Self-hosted</div>
</div><div class="vs-grid">
<div class="vs-check" data-a="rise" data-at="500" data-dur="480">
<div class="top"><div class="num">1</div><div class="name">Cost</div></div>
<div class="q">What do you pay as your runs grow?</div>
</div>
<div data-a="rise" data-at="700" data-dur="480">
<div class="vs-cell c-sky" style="--win:0" data-at="1350" data-dur="500">
<div class="txt">A paid plan with a quota of workflow executions.</div><div class="meh" data-a="fade" data-at="1450" data-dur="420"></div>
</div>
</div><div data-a="rise" data-at="860" data-dur="480">
<div class="vs-cell c-mint win" style="--win:1" data-at="1350" data-dur="500">
<div class="txt">The Community edition is free. You pay for the server.</div><div class="fit" data-a="pop" data-at="1450" data-dur="420" data-ease="back"><i data-icon="check"></i>BETTER FIT</div>
</div>
</div>
</div><div class="vs-grid">
<div class="vs-check" data-a="rise" data-at="2000" data-dur="480">
<div class="top"><div class="num">2</div><div class="name">Setup</div></div>
<div class="q">Who runs the server and the updates?</div>
</div>
<div data-a="rise" data-at="2200" data-dur="480">
<div class="vs-cell c-sky win" style="--win:1" data-at="2850" data-dur="500">
<div class="txt">Sign up and build. n8n runs it for you.</div><div class="fit" data-a="pop" data-at="2950" data-dur="420" data-ease="back"><i data-icon="check"></i>BETTER FIT</div>
</div>
</div><div data-a="rise" data-at="2360" data-dur="480">
<div class="vs-cell c-mint" style="--win:0" data-at="2850" data-dur="500">
<div class="txt">You run the server, the updates and the backups.</div><div class="meh" data-a="fade" data-at="2950" data-dur="420"></div>
</div>
</div>
</div><section class="card vs-pilot" data-a="rise" data-at="3700" data-dur="480">
<div>
<div class="top"><div class="num">3</div><div class="name">Choose</div></div>
<div class="q">Pick by who will maintain it, not by price alone.</div>
</div>
<div class="chips"><div class="vs-chip" data-a="pop" data-at="4050" data-dur="420" data-ease="back"><i data-icon="check"></i>No ops person: Cloud</div><div class="vs-chip" data-a="pop" data-at="4310" data-dur="420" data-ease="back"><i data-icon="check"></i>High volume: self-host</div><div class="vs-chip" data-a="pop" data-at="4570" data-dur="420" data-ease="back"><i data-icon="check"></i>Strict data rules: self-host</div></div>
</section><section class="card vs-verdict">
<div class="label">The split</div>
<p>Start on <span class="mark" data-at="5200" data-dur="520">Cloud</span>. Self-host when <span class="mark" data-at="5720" data-dur="520">volume or data rules</span> demand it.</p>
</section>
```

### Template: duo

**Use for:** Two tools or concepts that work as a pair, each in its own big card, plus two short closing cards.

**Loop length:** `data-duration="10800"`

- Card i (0 or 1) starts at 300 + i × 3300 ms: the command types at +0, its chip pops at +700, bullets rise from +800 (330 ms apart), the "use it when" box follows, panel items appear from +1000.
- The two closing cards rise after both big cards (first at 300 + 2 × 3300 + 200).
- A panel is either a numbered list ("du-doc" lines) or a 3-step flow ("du-node" with "du-link" between). The example shows one of each.
- A command starting with "$ " or "label: " gets its prefix in <b> and the rest typed.
- Budgets: card name ≤ 14 characters, command ≤ 38, bullet ≤ 70, panel line ≤ 30, closing text ≤ 62.

CSS (paste into the shell's style block):

```css
.tpl-duo .content{display: grid;grid-template-rows: 1fr 1fr 112px;gap: 16px}
.du-card{display: flex;flex-direction: column;padding: 22px 26px;min-height: 0;border-width: 1.5px}
.du-head{display: flex;align-items: center;gap: 16px}
.du-head .name{font-family: var(--display);font-weight: 740;font-size: 37px;letter-spacing: -0.015em}
.du-head .tag{margin-left: auto;font-family: var(--mono);font-weight: 500;font-size: 16px;letter-spacing: 0.18em;color: var(--c)}
.du-bar{display: flex;align-items: center;gap: 16px;height: 54px;margin-top: 16px;padding: 0 12px 0 18px;border-radius: 15px;border: 1px solid var(--line);background: #090b10}
.du-bar .dots{display: flex;gap: 7px}
.du-bar .dots i{width: 11px;height: 11px;border-radius: 50%}
.du-bar .dots i:nth-child(1){background: #ff5f57}
.du-bar .dots i:nth-child(2){background: #febc2e}
.du-bar .dots i:nth-child(3){background: #28c840}
.du-bar .code{flex: 1;font-family: var(--mono);font-size: 22px;white-space: nowrap}
.du-bar .code b{color: var(--c);font-weight: 600}
.du-bar .chip{height: 32px;padding: 0 12px;display: grid;place-items: center;border-radius: 9px;background: color-mix(in srgb,var(--c) 16%,transparent);color: var(--c);font-family: var(--mono);font-size: 15px;letter-spacing: 0.06em}
.du-body{flex: 1;display: grid;grid-template-columns: 1fr 352px;gap: 22px;margin-top: 16px;min-height: 0}
.du-left{display: flex;flex-direction: column;gap: 11px}
.du-bullet{display: grid;grid-template-columns: 28px 1fr;gap: 12px;font-size: 22px;line-height: 1.26;color: var(--ink-2)}
.du-bullet b{color: var(--ink);font-weight: 600}
.du-bullet .ic{display: grid;place-items: center;width: 28px;height: 28px;margin-top: 1px;border-radius: 50%;border: 1.5px solid color-mix(in srgb,var(--c) 60%,transparent);color: var(--c)}
.du-bullet .ic svg{width: 16px;height: 16px;stroke-width: 3}
.du-when{margin-top: auto;padding: 11px 16px 12px;border-radius: 14px;background: rgba(255,255,255,0.045)}
.du-when .k{font-family: var(--mono);font-size: 14px;letter-spacing: 0.17em;color: var(--c)}
.du-when .v{margin-top: 3px;font-size: 21px;line-height: 1.24;color: var(--ink)}
.du-panel{display: flex;flex-direction: column;padding: 14px 16px;border-radius: 16px;border: 1px solid var(--line);background: #090b10}
.du-panel .k{font-family: var(--mono);font-size: 14px;letter-spacing: 0.17em;color: var(--ink-3)}
.du-panel .items{flex: 1;display: flex;flex-direction: column;justify-content: center;gap: 8px;margin-top: 8px}
.du-doc{display: flex;align-items: center;gap: 11px;font-size: 20px;color: var(--ink)}
.du-doc i{flex: none;width: 22px;font-family: var(--mono);font-style: normal;font-size: 14px;color: var(--ink-3)}
.du-node{display: flex;align-items: center;gap: 10px;height: 38px;padding: 0 14px;border-radius: 11px;border: 1.5px solid color-mix(in srgb,var(--c) 55%,transparent);background: color-mix(in srgb,var(--c) 8%,transparent);font-family: var(--display);font-weight: 600;font-size: 20px}
.du-node svg{width: 20px;height: 20px;color: var(--c)}
.du-link{width: 2px;height: 10px;margin: -4px 0 -4px 22px;background: var(--c);transform: scaleY(var(--p,1));transform-origin: top}
.du-foot{display: grid;grid-template-columns: 1fr 1fr;gap: 16px}
.du-mini{display: flex;align-items: center;gap: 16px;padding: 0 22px}
.du-mini .name{font-family: var(--display);font-weight: 720;font-size: 27px;line-height: 1.1}
.du-mini .text{margin-top: 3px;font-size: 19.5px;line-height: 1.24;color: var(--ink-2)}
```

Example body (title of this example: "Run AI on your laptop for free"):

```html
<section class="card du-card c-sky" data-spot="300,3300">
<div class="du-head"><div class="num">1</div><div class="name">Ollama</div><div class="tag">THE ENGINE</div></div>
<div class="du-bar"><div class="dots"><i></i><i></i><i></i></div><div class="code"><b>$</b><span data-at="300" data-dur="750" data-ease="linear" data-type=" ollama run gemma4"> ollama run gemma4</span></div><div class="chip" data-a="pop" data-at="1000" data-dur="380" data-ease="back">terminal</div></div>
<div class="du-body">
<div class="du-left">
<div class="du-bullet" data-a="rise" data-at="1100" data-dur="420"><div class="ic"><i data-icon="check"></i></div><div><b>Downloads a model and runs it</b> on your own machine.</div></div><div class="du-bullet" data-a="rise" data-at="1430" data-dur="420"><div class="ic"><i data-icon="check"></i></div><div>Works on macOS, Windows and Linux.</div></div>
<div class="du-when" data-a="rise" data-at="1760" data-dur="420"><div class="k">USE IT WHEN</div><div class="v">You want a model that runs on your own machine.</div></div>
</div>
<div class="du-panel"><div class="k">GOOD TO KNOW</div><div class="items"><div class="du-doc" data-a="rise" data-at="1300" data-dur="380"><i>01</i>★ 188k stars on GitHub</div><div class="du-doc" data-a="rise" data-at="1560" data-dur="380"><i>02</i>Small option: gemma4:e2b</div><div class="du-doc" data-a="rise" data-at="1820" data-dur="380"><i>03</i>That one is a 7.2 GB download</div><div class="du-doc" data-a="rise" data-at="2080" data-dur="380"><i>04</i>Plan for about 8 GB of memory</div></div></div>
</div>
</section><section class="card du-card c-lime" data-spot="3600,3300">
<div class="du-head"><div class="num">2</div><div class="name">Open WebUI</div><div class="tag">THE CHAT</div></div>
<div class="du-bar"><div class="dots"><i></i><i></i><i></i></div><div class="code"><b>$</b><span data-at="3600" data-dur="750" data-ease="linear" data-type=" pip install open-webui"> pip install open-webui</span></div><div class="chip" data-a="pop" data-at="4300" data-dur="380" data-ease="back">then: open-webui serve</div></div>
<div class="du-body">
<div class="du-left">
<div class="du-bullet" data-a="rise" data-at="4400" data-dur="420"><div class="ic"><i data-icon="check"></i></div><div><b>A chat window in your browser</b> for your local models.</div></div><div class="du-bullet" data-a="rise" data-at="4730" data-dur="420"><div class="ic"><i data-icon="check"></i></div><div>Built to run entirely offline. Connects through Ollama.</div></div>
<div class="du-when" data-a="rise" data-at="5060" data-dur="420"><div class="k">USE IT WHEN</div><div class="v">You want to chat in a browser, not a terminal.</div></div>
</div>
<div class="du-panel"><div class="k">HOW IT FITS · ★ 160k</div><div class="items"><div class="du-node" data-a="pop" data-at="4600" data-dur="380" data-ease="back"><i data-icon="message"></i>You type at localhost:8080</div><div class="du-link" data-at="4800" data-dur="220"></div><div class="du-node" data-a="pop" data-at="5020" data-dur="380" data-ease="back"><i data-icon="laptop"></i>Ollama runs the model</div><div class="du-link" data-at="5220" data-dur="220"></div><div class="du-node" data-a="pop" data-at="5440" data-dur="380" data-ease="back"><i data-icon="done"></i>The answer stays local</div></div></div>
</div>
</section><div class="du-foot"><section class="card du-mini" data-a="rise" data-at="7100" data-dur="480">
<div class="num">3</div>
<div><div class="name">Start small</div><div class="text">Pick a small model first. Bigger ones need more memory.</div></div>
</section><section class="card du-mini" data-a="rise" data-at="7480" data-dur="480">
<div class="num">4</div>
<div><div class="name">Then go offline</div><div class="text">After the download, both tools work with no internet.</div></div>
</section></div>
```

### Template: pipeline

**Use for:** Exactly 4 steps that happen in order, with one example run shown as a log underneath.

**Loop length:** `data-duration="10800"`

- Step i (counting from 0) starts at 400 + i × 1900 ms: its chip pulses, the mono line types at +100, the key word rises at +850, the stop on the rail pops at +0, and log line i appears at +450.
- The rail fill runs from 400 ms for 3 × 1900 ms. Keep --full:726px on it: that is the rail length for 4 steps.
- The meter fills part-way during step 3 and completes at step 4.
- Budgets: step name ≤ 11 characters, mono line ≤ 52, key ≤ 11, note ≤ 30, log line ≤ 52.

CSS (paste into the shell's style block):

```css
.tpl-pipeline .content{display: grid;grid-template-rows: 60px 286px 58px 1fr}
.pl-cols{display: grid;grid-template-columns: repeat(var(--n),1fr);gap: 14px}
.pl-chip{display: flex;align-items: center;gap: 12px;padding: 0 12px;border-radius: 18px;border: 1.5px solid var(--line);background: #0c0e14;font-family: var(--display);font-weight: 700;font-size: 25px;letter-spacing: -0.01em}
.pl-chip .num{width: 38px;height: 38px;border-radius: 11px;font-size: 22px}
.pl-screens{padding-top: 26px}
.pl-screen{position: relative;display: flex;flex-direction: column;padding: 18px 18px 20px;border-radius: 6px 6px 20px 20px;border: 1.5px solid color-mix(in srgb,var(--c) 38%,transparent);border-top: 3px solid var(--c);background: linear-gradient(180deg,color-mix(in srgb,var(--c) 9%,#0b0d12),#0a0c11)}
.pl-screen::before{content: '';position: absolute;left: 50%;top: -29px;width: 2px;height: 26px;background: var(--c);opacity: 0.7}
.pl-screen .say{font-family: var(--mono);font-size: 19.5px;line-height: 1.34;color: var(--ink)}
.pl-screen .say::before{content: '› ';color: var(--c)}
.pl-screen .key{margin-top: auto;padding-top: 14px;border-top: 1px solid var(--line);font-family: var(--display);font-weight: 760;font-size: 33px;line-height: 1.05;letter-spacing: -0.02em;color: var(--c)}
.pl-screen .note{margin-top: 6px;min-height: calc(var(--note-lines,1) * 1.22em);font-size: 19.5px;line-height: 1.22;color: var(--ink-2)}
.pl-rail{position: relative;height: 100%}
.pl-rail .line{position: absolute;left: calc(100% / var(--n) / 2);right: calc(100% / var(--n) / 2);top: 50%;height: 4px;margin-top: -2px;border-radius: 2px;background: #1b1f29}
.pl-rail .line i{display: block;height: 100%;width: calc(var(--p,1) * 100%);border-radius: 2px;background: linear-gradient(90deg,var(--sky),var(--violet),var(--amber),var(--mint));background-size: var(--full) 100%;box-shadow: 0 0 16px 1px color-mix(in srgb,var(--accent) 70%,transparent)}
.pl-rail .stops{position: absolute;inset: 0}
.pl-stop{display: grid;place-items: center}
.pl-stop i{display: grid;place-items: center;width: 34px;height: 34px;border-radius: 50%;background: var(--c);color: #071018;box-shadow: 0 0 0 6px var(--bg),0 0 26px var(--c)}
.pl-stop svg{width: 19px;height: 19px;stroke-width: 2.6}
.pl-log{display: flex;flex-direction: column;padding: 22px 28px 20px}
.pl-log .top{display: flex;justify-content: space-between;align-items: baseline;padding-bottom: 14px;border-bottom: 1px solid var(--line)}
.pl-log h2{margin: 0;font-family: var(--display);font-weight: 700;font-size: 31px;letter-spacing: -0.01em}
.pl-log .lines{flex: 1;display: grid}
.pl-line{display: grid;grid-template-columns: 40px 168px 1fr;gap: 14px;align-items: center;border-bottom: 1px solid var(--line)}
.pl-line .dir{display: grid;place-items: center;width: 40px;height: 40px;border-radius: 12px;background: color-mix(in srgb,var(--c) 15%,transparent);color: var(--c)}
.pl-line .dir svg{width: 22px;height: 22px}
.pl-line .dir.in svg{transform: rotate(180deg)}
.pl-line .who{font-family: var(--mono);font-size: 18px;letter-spacing: 0.1em;text-transform: uppercase;color: var(--c)}
.pl-line .what{font-size: 23px;line-height: 1.22;color: var(--ink)}
.pl-meter{display: flex;align-items: center;gap: 16px;padding-top: 16px}
.pl-meter .label{flex: none}
.pl-meter .track{position: relative;flex: 1;height: 14px;border-radius: 7px;background: #1b1f29;overflow: hidden}
.pl-meter .track i{position: absolute;top: 0;bottom: 0;border-radius: 7px}
.pl-meter .a{left: 0;background: var(--amber)}
.pl-meter .b{left: var(--from);background: var(--mint)}
.pl-meter .state{position: relative;flex: none;width: 150px;height: 26px;font-family: var(--mono);font-size: 18px;letter-spacing: 0.08em}
.pl-meter .state > span{position: absolute;right: 0;top: 0;white-space: nowrap}
.pl-meter .working{color: var(--amber)}
.pl-meter .verified{color: var(--mint)}
```

Example body (title of this example: "Build a voice agent from open-source repos"):

```html
<div class="pl-cols" style="--n:4"><div class="pl-chip c-sky" data-spot="400,1900"><div class="num">1</div>Listen</div><div class="pl-chip c-violet" data-spot="2300,1900"><div class="num">2</div>Transcribe</div><div class="pl-chip c-amber" data-spot="4200,1900"><div class="num">3</div>Think</div><div class="pl-chip c-mint" data-spot="6100,1900"><div class="num">4</div>Speak</div></div>
<div class="pl-cols pl-screens" style="--n:4;--note-lines:2"><div class="pl-screen c-sky">
<div class="say" data-at="500" data-dur="800" data-ease="linear" data-type="Detect when the caller starts and stops speaking.">Detect when the caller starts and stops speaking.</div>
<div class="key" data-a="rise" data-at="1250" data-dur="420">Silero VAD</div>
<div class="note" data-a="fade" data-at="1400" data-dur="420">★ 10.8k stars</div>
</div><div class="pl-screen c-violet">
<div class="say" data-at="2400" data-dur="800" data-ease="linear" data-type="Turn the caller's speech into text, locally.">Turn the caller's speech into text, locally.</div>
<div class="key" data-a="rise" data-at="3150" data-dur="420">Whisper</div>
<div class="note" data-a="fade" data-at="3300" data-dur="420">★ 27.1k stars (faster-whisper)</div>
</div><div class="pl-screen c-amber">
<div class="say" data-at="4300" data-dur="800" data-ease="linear" data-type="Write the reply with a local language model.">Write the reply with a local language model.</div>
<div class="key" data-a="rise" data-at="5050" data-dur="420">Ollama</div>
<div class="note" data-a="fade" data-at="5200" data-dur="420">★ 188k stars</div>
</div><div class="pl-screen c-mint">
<div class="say" data-at="6200" data-dur="800" data-ease="linear" data-type="Turn the reply back into a voice.">Turn the reply back into a voice.</div>
<div class="key" data-a="rise" data-at="6950" data-dur="420">Piper</div>
<div class="note" data-a="fade" data-at="7100" data-dur="420">★ 6.4k stars</div>
</div></div>
<div style="--n:4"><div class="pl-rail">
<div class="line"><i style="--full:726px" data-at="400" data-dur="5700" data-ease="linear"></i></div>
<div class="stops pl-cols" style="--n:4"><div class="pl-stop c-sky"><i data-a="pop" data-at="400" data-dur="420" data-ease="back"><i data-icon="ear"></i></i></div><div class="pl-stop c-violet"><i data-a="pop" data-at="2300" data-dur="420" data-ease="back"><i data-icon="mic"></i></i></div><div class="pl-stop c-amber"><i data-a="pop" data-at="4200" data-dur="420" data-ease="back"><i data-icon="bot"></i></i></div><div class="pl-stop c-mint"><i data-a="pop" data-at="6100" data-dur="420" data-ease="back"><i data-icon="speaker"></i></i></div></div>
</div></div>
<section class="card pl-log">
<div class="top"><h2>Pipecat connects all four</h2><div class="label">★ 17.5k · one caller turn</div></div>
<div class="lines"><div class="pl-line c-sky">
<div class="dir out" data-a="pop" data-at="850" data-dur="400" data-ease="back"><i data-icon="arrow"></i></div>
<div class="who" data-a="fade" data-at="850" data-dur="400">Listen</div>
<div class="what" data-at="1050" data-dur="800" data-ease="linear" data-type="Caller stops talking. Silence detected.">Caller stops talking. Silence detected.</div>
</div><div class="pl-line c-violet">
<div class="dir out" data-a="pop" data-at="2750" data-dur="400" data-ease="back"><i data-icon="arrow"></i></div>
<div class="who" data-a="fade" data-at="2750" data-dur="400">Transcribe</div>
<div class="what" data-at="2950" data-dur="800" data-ease="linear" data-type="Speech becomes text: &quot;Any slots on Tuesday?&quot;">Speech becomes text: &quot;Any slots on Tuesday?&quot;</div>
</div><div class="pl-line c-amber">
<div class="dir out" data-a="pop" data-at="4650" data-dur="400" data-ease="back"><i data-icon="arrow"></i></div>
<div class="who" data-a="fade" data-at="4650" data-dur="400">Think</div>
<div class="what" data-at="4850" data-dur="800" data-ease="linear" data-type="The local model writes a short reply.">The local model writes a short reply.</div>
</div><div class="pl-line c-mint">
<div class="dir out" data-a="pop" data-at="6550" data-dur="400" data-ease="back"><i data-icon="arrow"></i></div>
<div class="who" data-a="fade" data-at="6550" data-dur="400">Speak</div>
<div class="what" data-at="6750" data-dur="800" data-ease="linear" data-type="Caller hears: &quot;Yes, 3 pm is free.&quot;">Caller hears: &quot;Yes, 3 pm is free.&quot;</div>
</div></div>
<div class="pl-meter">
<div class="label">One turn</div>
<div class="track">
<i class="a" style="--w:60%" data-a="bar" data-at="4850" data-dur="900"></i>
<i class="b" style="--from:0%;--w:100%" data-a="bar" data-at="6750" data-dur="700"></i>
</div>
<div class="state">
<span data-a="fadeout" data-at="6750" data-dur="300"><span class="working" data-a="fade" data-at="4850" data-dur="400">THINKING</span></span>
<span class="verified" data-a="fade" data-at="7050" data-dur="400">ANSWERED</span>
</div>
</div>
</section>
```

### Template: stats

**Use for:** One headline number broken into 3 parts, with a gauge, two supporting numbers and a one-line rule.

**Loop length:** `data-duration="9500"`

- The 3 breakdown bars form a waterfall: for each bar, --x is the sum of the earlier values as a percent of the total, and --w is its own share.
- Gauge: keep the arc path as it is. Set --v to value ÷ max. Keep the TARGET tick at the top by choosing max = 2 × target.
- Timing: hero number 300 ms, gauge 500 ms, breakdown row i (counting from 0) at 2300 + i × 780 ms, the two review numbers at 4890 and 5210 ms, the rule highlights at 5990 and 6470 ms.
- If the numbers are illustrative or from one personal setup, say so in the tag: EXAMPLE, or EXAMPLE plus one noun ("EXAMPLE CALL").
- Budgets: hero note ≤ 32 characters, row name ≤ 10, row text ≤ 26, rule ≤ 28 with 1 or 2 highlighted words.

CSS (paste into the shell's style block):

```css
.tpl-stats .content{display: grid;grid-template-rows: 318px 1fr 186px;gap: 18px}
.tpl-stats .row{display: grid;gap: 18px;min-height: 0}
.tpl-stats .row-top{grid-template-columns: 1.42fr 1fr}
.tpl-stats .row-end{grid-template-columns: 1.12fr 1fr}
.st-hero{padding: 28px 32px;display: flex;flex-direction: column}
.st-hero .big{display: flex;align-items: baseline;gap: 14px;margin-top: 10px;color: var(--accent);font-family: var(--display);font-weight: 780;font-size: 138px;line-height: 0.95;letter-spacing: -0.035em}
.st-hero .big small{font-size: 52px;color: var(--ink);letter-spacing: -0.01em}
.st-hero .note{margin-top: 8px;font-size: 23px;color: var(--ink-2)}
.st-hero .segs{display: flex;gap: 6px;margin-top: auto;height: 16px}
.st-hero .seg{height: 100%;border-radius: 8px;background: #1b1f29;overflow: hidden}
.st-hero .seg i{display: block;height: 100%;border-radius: 8px;background: var(--c)}
.st-gauge{padding: 28px 28px 22px;display: flex;flex-direction: column;align-items: center}
.st-gauge .label{align-self: flex-start}
.st-gauge .dial{position: relative;width: 300px;height: 176px;margin-top: 24px}
.st-gauge svg{position: absolute;inset: 0;width: 100%;height: 100%;overflow: visible}
.st-gauge .track{stroke: #1f232d}
.st-gauge .val{stroke: var(--accent);stroke-dasharray: 1;stroke-dashoffset: calc(1 - var(--p,1) * var(--v))}
.st-gauge .tick{stroke: var(--ink);stroke-width: 3}
.st-gauge .tick-label{fill: var(--ink-2);font-family: var(--mono);font-size: 14px;letter-spacing: 0.12em}
.st-gauge .end{fill: var(--ink-3);font-family: var(--mono);font-size: 15px}
.st-gauge .read{position: absolute;left: 0;right: 0;bottom: 30px;text-align: center}
.st-gauge .read b{font-family: var(--display);font-weight: 780;font-size: 58px;line-height: 0.9;letter-spacing: -0.03em}
.st-gauge .read span{margin-left: 3px;font-family: var(--display);font-weight: 700;font-size: 30px;color: var(--ink-2)}
.st-gauge .pill{margin-top: auto;padding: 9px 22px;border-radius: 999px;background: var(--accent);color: var(--accent-ink);font-family: var(--display);font-weight: 700;font-size: 22px}
.st-break{padding: 24px 30px 14px;display: flex;flex-direction: column}
.st-break .top{display: flex;justify-content: space-between;align-items: baseline;padding-bottom: 18px;border-bottom: 1px solid var(--line)}
.st-break h2{margin: 0;font-family: var(--display);font-weight: 700;font-size: 33px;letter-spacing: -0.01em}
.st-break .rows{flex: 1;display: grid}
.st-break .r{display: grid;grid-template-columns: 56px 258px 1fr 132px;gap: 18px;align-items: center;border-bottom: 1px solid var(--line)}
.st-break .r:last-child{border-bottom: 0}
.st-break .name{font-family: var(--display);font-weight: 650;font-size: 28px;line-height: 1.1}
.st-break .desc{margin-top: 3px;font-size: 20px;line-height: 1.2;color: var(--ink-2)}
.st-break .track{position: relative;height: 22px;border-radius: 11px;background: #1b1f29}
.st-break .fill{position: absolute;top: 0;bottom: 0;left: var(--x);border-radius: 11px;background: linear-gradient(90deg,color-mix(in srgb,var(--c) 62%,#0b0d12),var(--c));box-shadow: 0 0 22px -4px color-mix(in srgb,var(--c) 80%,transparent)}
.st-break .v{text-align: right;font-family: var(--mono);font-weight: 500;font-size: 29px}
.st-break .v small{margin-left: 6px;font-size: 17px;color: var(--ink-2)}
.st-review{padding: 24px 30px;display: flex;flex-direction: column}
.st-review .pair{margin-top: auto;display: grid;grid-template-columns: 1fr 1fr;gap: 22px}
.st-review .n{font-family: var(--display);font-weight: 760;font-size: 54px;line-height: 1;letter-spacing: -0.025em}
.st-review .n small{margin-left: 6px;font-size: 25px;color: var(--ink-2);letter-spacing: 0}
.st-review .t{margin-top: 7px;font-size: 21px;color: var(--ink-2)}
.st-review .item + .item{padding-left: 22px;border-left: 1px solid var(--line)}
.st-quote{padding: 24px 30px;display: flex;flex-direction: column}
.st-quote p{margin: auto 0 0;font-family: var(--display);font-weight: 760;font-size: 44px;line-height: 1.18;letter-spacing: -0.02em}
```

Example body (title of this example: "Measure voice AI latency correctly"):

```html
<div class="row row-top">
<section class="card st-hero">
<div class="label">Time to first audio</div>
<div class="big"><span data-at="300" data-dur="1500" data-count-to="980">980</span><small>ms</small></div>
<div class="note">Last word in, first sound out.</div>
<div class="segs"><div class="seg c-sky" style="flex:220"><i data-a="bar" data-at="300" data-dur="620"></i></div><div class="seg c-violet" style="flex:430"><i data-a="bar" data-at="720" data-dur="620"></i></div><div class="seg c-mint" style="flex:330"><i data-a="bar" data-at="1140" data-dur="620"></i></div></div>
</section>
<section class="card st-gauge">
<div class="label">How it feels</div>
<div class="dial">
<svg viewBox="0 0 300 176">
<path class="track" d="M42 142 A108 108 0 0 1 258 142" fill="none" stroke-width="22" stroke-linecap="round"/>
<path class="val" d="M42 142 A108 108 0 0 1 258 142" pathLength="1" fill="none" stroke-width="22" stroke-linecap="round" style="--v:0.49" data-at="500" data-dur="1500"/>
<line class="tick" x1="150" y1="18" x2="150" y2="6"/>
<text class="tick-label" x="150" y="-4" text-anchor="middle">TARGET</text>
<text class="end" x="42" y="173" text-anchor="middle">0</text>
<text class="end" x="258" y="173" text-anchor="middle">2s</text>
</svg>
<div class="read"><b data-at="500" data-dur="1500" data-count-to="0.98" data-fmt="dec2">0.98</b><span>s</span></div>
</div>
<div class="pill" data-a="pop" data-at="1900" data-dur="450" data-ease="back">Aim for under 1 second</div>
</section>
</div>
<section class="card st-break">
<div class="top"><h2>Where the time goes</h2><div class="label">One turn, stage by stage</div></div>
<div class="rows"><div class="r c-sky">
<div class="tile" data-a="pop" data-at="2300" data-dur="450" data-ease="back"><i data-icon="mic"></i></div>
<div data-a="fade" data-at="2300" data-dur="450"><div class="name">Start</div><div class="desc">Caller stops speaking</div></div>
<div class="track"><div class="fill" style="--x:0%;--w:22.448979591836736%" data-a="bar" data-at="2450" data-dur="680"></div></div>
<div class="v"><span data-at="2450" data-dur="680" data-count-to="220">220</span><small>ms</small></div>
</div><div class="r c-violet">
<div class="tile" data-a="pop" data-at="3080" data-dur="450" data-ease="back"><i data-icon="bot"></i></div>
<div data-a="fade" data-at="3080" data-dur="450"><div class="name">Model</div><div class="desc">Generating the response</div></div>
<div class="track"><div class="fill" style="--x:22.448979591836736%;--w:43.87755102040816%" data-a="bar" data-at="3230" data-dur="680"></div></div>
<div class="v"><span data-at="3230" data-dur="680" data-count-to="430">430</span><small>ms</small></div>
</div><div class="r c-mint">
<div class="tile" data-a="pop" data-at="3860" data-dur="450" data-ease="back"><i data-icon="wave"></i></div>
<div data-a="fade" data-at="3860" data-dur="450"><div class="name">Speech</div><div class="desc">Audio reaches the caller</div></div>
<div class="track"><div class="fill" style="--x:66.3265306122449%;--w:33.6734693877551%" data-a="bar" data-at="4010" data-dur="680"></div></div>
<div class="v"><span data-at="4010" data-dur="680" data-count-to="330">330</span><small>ms</small></div>
</div></div>
</section>
<div class="row row-end">
<section class="card st-review">
<div class="label">Review every week</div>
<div class="pair"><div class="item" data-a="rise" data-at="4890" data-dur="500">
<div class="n"><span data-at="4890" data-dur="800" data-count-to="980">980</span><small>ms</small></div>
<div class="t">the typical turn</div>
</div><div class="item" data-a="rise" data-at="5210" data-dur="500">
<div class="n"><span data-at="5210" data-dur="800" data-count-to="1640">1640</span><small>ms</small></div>
<div class="t">the slowest turns</div>
</div></div>
</section>
<section class="card st-quote">
<div class="label">The rule</div>
<p>From <span class="mark" data-at="5990" data-dur="520">silence</span> to <span class="mark" data-at="6470" data-dur="520">sound</span>.</p>
</section>
</div>
```

---

# PART 3: capture.js (optional)

Save this as `capture.js` to turn a finished `post.html` into `post.gif`,
`post.mp4` and `poster.png`.

```js
#!/usr/bin/env node
// Turns a post made with this skill (one self-contained HTML file) into
// post.gif, post.mp4 and poster.png.
//
//   node capture.js post.html [output-folder] [--gif-width 1080]
//
// Needs: Node 18+, `npm install playwright` (plus `npx playwright install
// chromium`), and ffmpeg on the PATH.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const WIDTH = 1080;
const HEIGHT = 1350;
const FPS = 30;
const GIF_FPS = 15;

function ffmpeg(args) {
  const result = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { encoding: 'utf8' });
  if (result.error) throw new Error(`Could not run ffmpeg: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`ffmpeg failed:\n${result.stderr}`);
}

async function main() {
  const args = process.argv.slice(2);
  let gifWidth = WIDTH;
  const flag = args.indexOf('--gif-width');
  if (flag !== -1) gifWidth = Number(args.splice(flag, 2)[1]);
  const [input, outArg] = args;
  if (!input) throw new Error('Usage: node capture.js post.html [output-folder] [--gif-width 1080]');

  const outDir = path.resolve(outArg || path.dirname(input));
  fs.mkdirSync(outDir, { recursive: true });

  // data-capture stops the page from playing on its own, so each frame can be
  // drawn for an exact timestamp.
  const html = fs.readFileSync(input, 'utf8').replace(/<html\b/i, '<html data-capture="1"');

  let playwright;
  try {
    playwright = require('playwright');
  } catch (err) {
    throw new Error('Playwright is not installed. Run: npm install playwright && npx playwright install chromium');
  }
  const browser = await playwright.chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const frameDir = fs.mkdtempSync(path.join(os.tmpdir(), 'frames-'));
  try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.setContent(html, { waitUntil: 'load' });
    // Web fonts are optional: carry on with the fallback font if they are slow.
    await Promise.race([page.evaluate(() => document.fonts.ready), page.waitForTimeout(4000)]);
    if (errors.length) throw new Error(`The page has a script error: ${errors.join('; ')}`);

    const ready = await page.evaluate(() => typeof window.renderAt === 'function');
    if (!ready) throw new Error('This HTML has no runtime (window.renderAt). The RUNTIME script from the kit is missing.');
    const duration = await page.evaluate(() => window.__duration);
    const holdTime = await page.evaluate(() => window.__holdTime);
    const canvas = page.locator('.canvas');

    await page.evaluate((t) => window.renderAt(t), holdTime);
    await canvas.screenshot({ path: path.join(outDir, 'poster.png') });

    const total = Math.round((duration / 1000) * FPS);
    for (let i = 0; i < total; i += 1) {
      await page.evaluate((t) => window.renderAt(t), (i * 1000) / FPS);
      await canvas.screenshot({ path: path.join(frameDir, `f_${String(i).padStart(5, '0')}.png`) });
    }
    const frames = ['-framerate', String(FPS), '-i', path.join(frameDir, 'f_%05d.png')];
    ffmpeg([
      '-stream_loop', '1', ...frames,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      path.join(outDir, 'post.mp4'),
    ]);
    ffmpeg([
      ...frames,
      '-filter_complex',
      `fps=${GIF_FPS},scale=${gifWidth}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=255:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,
      '-loop', '0',
      path.join(outDir, 'post.gif'),
    ]);
    console.log(`Wrote poster.png, post.mp4 and post.gif to ${outDir}`);
  } finally {
    fs.rmSync(frameDir, { recursive: true, force: true });
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
```
