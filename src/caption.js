// Builds the post caption in one consistent shape:
//   hook line / short one-line paragraphs / labelled sections with
//   "└" sub-lines / closing lines / repost ask / P.S. question / follow line.

function section(sec) {
  const out = [];
  if (sec.title) out.push(sec.title);
  for (const item of sec.items || []) {
    const lines = [item.text, ...(item.sub || []).map((line) => `└ ${line}`)];
    out.push(lines.join('\n'));
  }
  return out;
}

function buildCaption(caption, brand) {
  if (!caption) return '';
  const blocks = [caption.hook, ...(caption.lines || [])];
  for (const sec of caption.sections || []) blocks.push(...section(sec));
  blocks.push(...(caption.outro || []));
  if (caption.repost) blocks.push(`Repost ♻️ ${caption.repost}`);
  if (caption.ps) blocks.push(`P.S. ${caption.ps}`);
  if (brand.captionSignoff) blocks.push(brand.captionSignoff);
  if (caption.tags && caption.tags.length) blocks.push(caption.tags.map((tag) => `#${tag}`).join(' '));
  return `${blocks.filter(Boolean).join('\n\n')}\n`;
}

module.exports = { buildCaption };
