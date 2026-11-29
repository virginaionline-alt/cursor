# Infographic Studio

Turns a small JSON file into a ready-to-post LinkedIn infographic: an animated
GIF, an MP4, a still PNG, and a caption written in a fixed format.

Every post is 1080 × 1350 (4:5 portrait), dark theme, with your "Follow" badge
at the bottom.

## Quick start

```bash
npm install                 # installs Playwright
npx playwright install chromium
node src/build.js           # builds every post in posts/
```

You also need `ffmpeg` on your PATH (it encodes the MP4 and GIF).

Results land in `out/<post-id>/`:

| File | Use |
| --- | --- |
| `post.gif` | Animated image post (loops) |
| `post.mp4` | Video post (two loops of the animation) |
| `poster.png` | Still image of the finished frame |
| `caption.txt` | The caption, ready to paste |
| `preview.html` | Self-contained preview; open it in any browser to watch the loop |

Other commands:

```bash
node src/build.js voice-latency            # one post
node src/build.js --only png,html          # stills only (fast, good while editing)
node src/build.js --gif-width 864          # smaller GIF files
```

## Your brand

Edit `brand.json`:

- `follow` — the three parts of the badge: "Follow" · name · rest of the line
- `site` — small line under the badge
- `avatar` — photo used in the badge (replace `assets/avatar.jpg`; if the file
  is missing, your initials are shown instead)
- `accent` — the highlight colour
- `captionSignoff` — last line of every caption

A single post can override the accent with `"accent": "#..."`.

## Writing a post

Add a file to `posts/`. The file name is the post id. Every post has:

```json
{
  "template": "stats",
  "glyph": "timer",
  "title": "Measure voice AI latency {correctly}",
  "subtitle": "Time one turn the way the caller hears it.",
  "chip": "EXAMPLE CALL",
  "data": { },
  "caption": { }
}
```

- Words inside `{braces}` in the title are shown in the accent colour.
- `glyph` and every `icon` is a key from `src/icons.js`.
- `chip` is optional (small tag at the top right).
- Colours are `sky`, `mint`, `violet`, `amber`, `rose`, `lime`.
- Optional layout tweaks: `titleSize`, `contentTop` (use a smaller value when
  the title fits on one line), `duration` (loop length in ms).

### Templates

The fastest way to start a post is to copy the sample that uses the template.

| Template | What it shows | Sample |
| --- | --- | --- |
| `stats` | One hero number, a gauge, a stage-by-stage bar breakdown, two review numbers and a one-line rule | `posts/voice-latency.json` |
| `versus` | Two options compared check by check, with the better fit marked, a pilot row and a verdict | `posts/voice-vs-human.json` |
| `rules` | Numbered rules; each one strikes out the weak version and types the better one | `posts/voice-prompt.json` |
| `duo` | Two concepts explained in two large cards, plus two short closing cards | `posts/skills-vs-tools.json` |
| `pipeline` | Steps in a row joined by a rail, with a log of one example run underneath | `posts/task-handoff.json` |
| `list` | A ranked list (tools, repos, courses) with a number and a bar on each row, and a total at the bottom | `posts/agent-repos.json` |

### Caption

```json
"caption": {
  "hook": "First line. This is what shows before '...more'.",
  "lines": ["One short sentence per line.", "Each becomes its own paragraph."],
  "sections": [
    { "items": [ { "text": "Step 1: Do this.", "sub": ["Detail.", "Detail."] } ] }
  ],
  "outro": ["Closing lines."],
  "repost": "to help someone who ...",
  "ps": "A question that invites a comment?"
}
```

The builder lays this out as: hook, short lines, steps with `↳` sub-lines,
closing lines, the repost ask, the P.S. and your sign-off.

For full control, use `body` in place of `lines`, `sections` and `outro`: a
list where every entry is one paragraph, and `\n` keeps lines directly under
each other. The newer posts use this (see `posts/voice-stack.json`). The
caption rules themselves are in `skill/animated-infographic-post/SKILL.md`.

## Before you post

- The first five posts (`voice-*`, `skills-vs-tools`, `task-handoff`) were
  written from the topics of the existing "Tech with Taufique" graphics. Two of
  them contain illustrative numbers: the latency figures in `voice-latency` and
  the invoice export in `task-handoff` are marked as examples in the graphic.
  Replace them with your own measurements if you have them.
- Posts that cite outside facts (GitHub stars, pricing models, commands) were
  checked against the official pages on 28 November 2026. Star counts and
  pricing change, so re-check them if you post later, and update the date shown
  in the graphic.

## Use it in any AI chat (the skill)

`skill/` holds the same system written as instructions an AI can follow:

| File | Use |
| --- | --- |
| `skill/animated-infographic-post-portable.md` | One file for any AI chat. Upload or paste it, then write "Follow this skill. Topic: ...". |
| `skill/animated-infographic-post/` | The same skill as a folder for Claude (`SKILL.md`, the kit, and an export script). |
| `skill/animated-infographic-post.skill` | The folder packaged for installing in Claude. |
| `skill/samples/invoice-workflow/` | A post that a smaller test model made from the skill file alone, as a reference for what to expect. |

The chat gives you a single HTML file and the caption. To turn that HTML into
a GIF, MP4 and PNG:

```bash
node skill/animated-infographic-post/scripts/capture.js post.html
```

The kit inside the skill is generated from the real templates. After changing
a template or the styling, run `node src/export-skill.js` to refresh it.

## How it works

- `src/templates/*.js` — each template returns HTML and CSS for the post body.
- `src/runtime.js` — runs in the page. Every animated value is a function of
  time, so any frame can be drawn exactly with `window.renderAt(ms)`.
- `src/render.js` — opens the page in headless Chromium, steps through the
  loop frame by frame, and hands the frames to ffmpeg.
- `src/base.css` — colours, type, header, footer and the animation helpers.

To add a template, create `src/templates/<name>.js` exporting
`{ css, render(spec, helpers), duration }` and use `"template": "<name>"` in a
post.

## Fonts

Bricolage Grotesque, Geist and Geist Mono are bundled in `assets/fonts/` under
the SIL Open Font License (license texts are alongside them).
