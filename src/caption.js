// Builds the post caption.
//
// Preferred shape:
//   "caption": {
//     "hook": "First line. Shown before '...more'.",
//     "body": [
//       "One short sentence per entry.",
//       "Step 1: Do this.\n↳ Detail line.\n↳ Another detail.",   // "\n" keeps lines tight
//       "[Name] ★ 12k stars\n↳ What it does.\n→ https://..."
//     ],
//     "repost": "to help someone who ...",
//     "ps": "Which one are you trying first?"
//   }
// Every entry becomes its own paragraph (blank line between entries).
//
// The older shape (lines / sections / outro) still works.

function section(sec) {
  const out = [];
  if (sec.title) out.push(sec.title);
  for (const item of sec.items || []) {
    const lines = [item.text, ...(item.sub || []).map((line) => `↳ ${line}`)];
    out.push(lines.join('\n'));
  }
  return out;
}

function buildCaption(caption, brand) {
  if (!caption) return '';
  const blocks = [caption.hook];
  if (caption.body) {
    blocks.push(...caption.body);
  } else {
    blocks.push(...(caption.lines || []));
    for (const sec of caption.sections || []) blocks.push(...section(sec));
    blocks.push(...(caption.outro || []));
  }
  if (caption.repost) blocks.push(`Repost ♻️ ${caption.repost}`);
  if (caption.ps) blocks.push(`P.S. ${caption.ps}`);
  if (brand.captionSignoff) blocks.push(brand.captionSignoff);
  if (caption.tags && caption.tags.length) blocks.push(caption.tags.map((tag) => `#${tag}`).join(' '));
  return `${blocks.filter(Boolean).join('\n\n')}\n`;
}

module.exports = { buildCaption };
