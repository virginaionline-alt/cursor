#!/usr/bin/env node
// Builds the portable skill from the real templates, so the skill and the
// generator never drift apart:
//
//   skill/animated-infographic-post/references/kit.md
//       the page shell, the icon list and all six templates (CSS + example)
//   skill/animated-infographic-post-portable.md
//       SKILL.md and the kit in ONE file, for pasting or uploading into any
//       AI chat
//
// Run: node src/export-skill.js
const fs = require('fs');
const path = require('path');
const { esc, rich, anim } = require('./page');
const { iconNames } = require('./icons');

const ROOT = path.join(__dirname, '..');
const SKILL_DIR = path.join(ROOT, 'skill', 'animated-infographic-post');

const minCss = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/}/g, '}\n')
    .trim();

const minJs = (js) =>
  js
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('//'))
    .join('\n');

const tidyHtml = (html) =>
  html
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');

// Icon paths, read from the icon set without the <svg> wrapper.
function iconPaths() {
  const source = fs.readFileSync(path.join(__dirname, 'icons.js'), 'utf8');
  const out = {};
  for (const name of iconNames) {
    const match = source.match(new RegExp(`\\n\\s*${name}: '([^']*)'`));
    if (match) out[name] = match[1];
  }
  return out;
}

function exampleBody(templateName, postId, trim) {
  const template = require(`./templates/${templateName}`);
  const spec = JSON.parse(fs.readFileSync(path.join(ROOT, 'posts', `${postId}.json`), 'utf8'));
  if (trim) trim(spec.data);
  // In the portable kit an icon is a placeholder the page script fills in.
  const helpers = { esc, rich, anim, icon: (name) => `<i data-icon="${name}"></i>` };
  return {
    css: minCss(template.css),
    body: tidyHtml(template.render(spec, helpers)),
    duration: template.duration,
    spec,
  };
}

const TEMPLATES = [
  {
    name: 'list',
    post: 'agent-repos',
    trim: (d) => {
      d.rows = d.rows.slice(0, 3);
    },
    use: 'A ranked list of 5 to 7 tools, repos, courses or ideas, each with one number.',
    notes: [
      'One row per item. Row i (from 0) starts at 400 + i × 520 ms: the wrapper rises, the number counts and the bar grows 100 ms later, and the row border pulses via data-spot="start,1020".',
      'Bar width: --w is the item value as a percent of the largest value.',
      'The example shows 3 rows; write all of yours the same way. More than 7 rows will not fit.',
      'The total at the bottom counts over the whole reveal (data-dur = rows × 520 + 500).',
      'A value with a decimal (27.1) needs data-fmt="dec1" on its number; whole values (114) take no data-fmt. The total follows the same rule.',
      'Monogram tile: 2 letters of the name. Do not draw real logos.',
      'Budgets: name ≤ 16 characters, tag ≤ 8, text ≤ 46.',
    ],
  },
  {
    name: 'rules',
    post: 'claude-code-prompts',
    trim: (d) => {
      d.rows = d.rows.slice(0, 2);
    },
    use: 'Exactly 4 rules or habits, each with a weak version struck out and a better version typed in.',
    notes: [
      'Row i (counting from 0) starts at 400 + i × 1900 ms. Inside a row: left side rises at +0, the weak line fades in at +300, the strike draws at +800, the tick pops at +1050, the better line types from +1100.',
      'The rail on the left starts at 400 ms and fills over rows × 1900 ms.',
      'Typing time for the better line: 650 ms for a short line, up to 900 ms for a long one.',
      'The example shows 2 rows; write 4.',
      'Budgets: name ≤ 12 characters, text ≤ 55, weak line ≤ 50, better line ≤ 85.',
    ],
  },
  {
    name: 'versus',
    post: 'n8n-cloud-vs-self',
    trim: (d) => {
      d.rows = d.rows.slice(0, 2);
    },
    use: 'Two options compared on exactly 3 checks, then a "how to choose" row and a one-line verdict.',
    notes: [
      'Row i (counting from 0) starts at 500 + i × 1500 ms. The winning cell gets class "win" and style="--win:1"; its border lights at +850 and the BETTER FIT tag pops at +950. The other cell keeps --win:0 and an empty "meh" div.',
      'After the rows: the choose row rises 200 ms after the last row slot ends, its chips pop one by one, and the verdict highlights wipe in 1500 ms later.',
      'The example shows 2 rows; write 3.',
      'Be fair: each side should win at least one check, or say why it cannot.',
      'Budgets: check name ≤ 11 characters, question ≤ 42, cell text ≤ 62, chip ≤ 28, verdict ≤ 70.',
    ],
  },
  {
    name: 'duo',
    post: 'local-ai',
    use: 'Two tools or concepts that work as a pair, each in its own big card, plus two short closing cards.',
    notes: [
      'Card i (0 or 1) starts at 300 + i × 3300 ms: the command types at +0, its chip pops at +700, bullets rise from +800 (330 ms apart), the "use it when" box follows, panel items appear from +1000.',
      'The two closing cards rise after both big cards (first at 300 + 2 × 3300 + 200).',
      'A panel is either a numbered list ("du-doc" lines) or a 3-step flow ("du-node" with "du-link" between). The example shows one of each.',
      'A command starting with "$ " or "label: " gets its prefix in <b> and the rest typed.',
      'Budgets: card name ≤ 14 characters, command ≤ 38, bullet ≤ 70, panel line ≤ 30, closing text ≤ 62.',
    ],
  },
  {
    name: 'pipeline',
    post: 'voice-stack',
    use: 'Exactly 4 steps that happen in order, with one example run shown as a log underneath.',
    notes: [
      'Step i (counting from 0) starts at 400 + i × 1900 ms: its chip pulses, the mono line types at +100, the key word rises at +850, the stop on the rail pops at +0, and log line i appears at +450.',
      'The rail fill runs from 400 ms for 3 × 1900 ms. Keep --full:726px on it: that is the rail length for 4 steps.',
      'The meter fills part-way during step 3 and completes at step 4.',
      'Budgets: step name ≤ 11 characters, mono line ≤ 52, key ≤ 11, note ≤ 30, log line ≤ 52.',
    ],
  },
  {
    name: 'stats',
    post: 'voice-latency',
    use: 'One headline number broken into 3 parts, with a gauge, two supporting numbers and a one-line rule.',
    notes: [
      'The 3 breakdown bars form a waterfall: for each bar, --x is the sum of the earlier values as a percent of the total, and --w is its own share.',
      'Gauge: keep the arc path as it is. Set --v to value ÷ max. Keep the TARGET tick at the top by choosing max = 2 × target.',
      'Timing: hero number 300 ms, gauge 500 ms, breakdown row i (counting from 0) at 2300 + i × 780 ms, the two review numbers at 4890 and 5210 ms, the rule highlights at 5990 and 6470 ms.',
      'If the numbers are illustrative or from one personal setup, say so in the tag: EXAMPLE, or EXAMPLE plus one noun ("EXAMPLE CALL").',
      'Budgets: hero note ≤ 32 characters, row name ≤ 10, row text ≤ 26, rule ≤ 28 with 1 or 2 highlighted words.',
    ],
  },
];

function buildKit() {
  const baseCss = minCss(fs.readFileSync(path.join(__dirname, 'base.css'), 'utf8')).replace(
    "'Bricolage',",
    "'Bricolage Grotesque',"
  );
  const runtime = minJs(fs.readFileSync(path.join(__dirname, 'runtime.js'), 'utf8'));
  const icons = iconPaths();

  const shell = `<!doctype html>
<html lang="en" data-duration="DURATION_MS">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>POST TITLE</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap" rel="stylesheet">
<style>
/* ===== BASE: copy unchanged ===== */
${baseCss}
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
${runtime}
</script>
</body>
</html>`;

  const iconList = Object.entries(icons)
    .map(([name, body]) => `${name}: '${body}',`)
    .join('\n');

  const parts = [];
  parts.push(`# Kit: page shell, icons and templates

Everything a post is assembled from. The page is 1080 × 1350 px. Copy the
shell, paste in one template's CSS and body, replace the words, and set the
timings.

## Contents

1. Page shell
2. Icons
3. Animation attributes
4. Templates: ${TEMPLATES.map((t) => t.name).join(', ')}

## 1. Page shell

Copy this file as the starting point of every post. Replace the UPPERCASE
placeholders. The BASE css and the RUNTIME script must be copied exactly and
completely: the animation stops working if any part is shortened. Line
breaks inside them do not matter.

- \`DURATION_MS\`: loop length. Use the value given with the template.
- \`tpl-TEMPLATE\`: the template name, for example \`tpl-list\`.
- \`--accent\`: the brand highlight colour.
- Title: wrap ONE phrase in \`<em>\`; it is shown in the accent colour and never breaks across lines, so keep it under 18 characters.
- A title of 30 characters or fewer fits on one line: then add \`--content-top:204px\` to the inline style of the \`.canvas\` div (next to \`--accent\`) so the body moves up. A longer title wraps to two lines: leave the default. Never let it reach three.
- Optional tag (\`hd-chip\`): it places itself at the right of the subtitle line. When you use it, keep the subtitle under 45 characters so the two do not meet.
- Footer photo: use \`<img src="PHOTO_URL" alt="">\` in place of the initials span when a photo URL or data URI is available.

\`\`\`html
${shell}
\`\`\`

## 2. Icons

Use an icon by name: \`<i data-icon="mic"></i>\`. The page script swaps it for
the drawing. Available names: ${Object.keys(icons).join(', ')}.

The lines below are entries for the \`ICONS\` object that is already in the
shell. Copy the lines for the icons you use over \`ICON_ENTRIES\`. The
\`const ICONS = {\` and the closing \`};\` are in the shell already.

\`\`\`js
${iconList}
\`\`\`

## 3. Animation attributes

Nothing is animated with CSS keyframes. Each animated element carries a start
time, and the runtime computes every frame from the clock, which is what makes
the loop exportable frame by frame.

| Attribute | Effect |
| --- | --- |
| \`data-a="rise" data-at="600" data-dur="450"\` | Fades in while moving up. \`data-at\` is the start in ms. |
| \`data-a="fade"\` | Fades in. |
| \`data-a="pop" data-ease="back"\` | Scales in with a small overshoot. Use for chips, ticks, tags. |
| \`data-a="bar" style="--w:62%"\` | Grows to the given width. |
| \`data-a="fadeout"\` | Fades out (used to swap one label for another). |
| \`data-count-to="212"\` (with \`data-at\`, \`data-dur\`) | Counts up to the number. Add \`data-fmt="dec1"\` or \`"dec2"\` for decimals. |
| \`data-type="Full sentence."\` (with \`data-at\`, \`data-dur\`, \`data-ease="linear"\`) | Types the text. Put the same text inside the element too. |
| \`class="mark" data-at="5200" data-dur="520"\` | A highlight that wipes in behind the words. |
| \`data-spot="400,1020"\` | A border glow that pulses once: start, length. |

Rules of thumb: reveal things in reading order, top to bottom. Use each
template's loop length as given: it already leaves a few seconds of the
finished frame before the loop restarts. Elements without \`data-at\` are
always visible, which is right for card frames, labels and headings.

Colours for rows and tiles: add class \`c-sky\`, \`c-mint\`, \`c-violet\`,
\`c-amber\`, \`c-rose\` or \`c-lime\`.
`);

  parts.push('## 4. Templates\n');
  for (const t of TEMPLATES) {
    const example = exampleBody(t.name, t.post, t.trim);
    parts.push(`### Template: ${t.name}

**Use for:** ${t.use}

**Loop length:** \`data-duration="${example.duration}"\`

${t.notes.map((note) => `- ${note}`).join('\n')}

CSS (paste into the shell's style block):

\`\`\`css
${example.css}
\`\`\`

Example body (title of this example: "${example.spec.title.replace(/[{}]/g, '')}"):

\`\`\`html
${example.body}
\`\`\`
`);
  }
  return parts.join('\n');
}

function main() {
  const kit = buildKit();
  fs.mkdirSync(path.join(SKILL_DIR, 'references'), { recursive: true });
  fs.writeFileSync(path.join(SKILL_DIR, 'references', 'kit.md'), kit);

  const skillFile = path.join(SKILL_DIR, 'SKILL.md');
  if (fs.existsSync(skillFile)) {
    // In the single-file version the kit and the script live further down
    // the same file, so point the instructions there.
    const skill = fs
      .readFileSync(skillFile, 'utf8')
      .replace(/^---[\s\S]*?---\s*/, '')
      .split('`references/kit.md`')
      .join('the Kit (Part 2 of this file)')
      .split("the skill's `scripts/capture.js`")
      .join('the capture.js script from Part 3 of this file')
      .trim();
    const captureScript = fs.readFileSync(path.join(SKILL_DIR, 'scripts', 'capture.js'), 'utf8').trim();
    const fence = '```';
    const portable = [
      '<!--',
      'HOW TO USE THIS FILE IN ANY AI CHAT',
      '1. Upload this file (or paste all of it) into the chat.',
      '2. Then write: "Follow this skill. Topic: <your topic>."',
      '   Add any facts, numbers or links you want used.',
      '',
      'This file has three parts:',
      '  PART 1  Instructions (read all of it)',
      '  PART 2  The Kit: page shell, icons, animation attributes, six templates',
      '          (read sections 1 to 3, then only the template you choose)',
      '  PART 3  capture.js, an optional script that turns the HTML into a GIF',
      '-->',
      '',
      '# PART 1: Instructions',
      '',
      skill.replace(/^# Animated infographic post\n/, '## Animated infographic post\n'),
      '',
      '---',
      '',
      '# PART 2: The Kit',
      '',
      kit.replace(/^# Kit: page shell, icons and templates\n/, '').trim(),
      '',
      '---',
      '',
      '# PART 3: capture.js (optional)',
      '',
      'Save this as `capture.js` to turn a finished `post.html` into `post.gif`,',
      '`post.mp4` and `poster.png`.',
      '',
      `${fence}js`,
      captureScript,
      fence,
      '',
    ].join('\n');
    fs.writeFileSync(path.join(ROOT, 'skill', 'animated-infographic-post-portable.md'), portable);
    console.log(`portable: ${portable.length} chars`);
  }
  console.log(`kit: ${kit.length} chars`);
}

main();
