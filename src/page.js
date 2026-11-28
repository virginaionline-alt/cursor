const fs = require('fs');
const path = require('path');
const { icon } = require('./icons');

const ROOT = path.join(__dirname, '..');

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// "Measure latency {correctly}" -> the braces become the accent phrase.
function rich(value, tag = 'em') {
  return esc(value).replace(/\{([^}]*)\}/g, `<${tag}>$1</${tag}>`);
}

// Attribute string for an animated element.
function anim(kind, at, dur = 600, easeName) {
  return `data-a="${kind}" data-at="${Math.round(at)}" data-dur="${Math.round(dur)}"${easeName ? ` data-ease="${easeName}"` : ''}`;
}

function dataUri(file, mime) {
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
}

function fontFaces() {
  const fonts = [
    ['Bricolage', 'BricolageGrotesque-wght.woff2', '200 800'],
    ['Geist', 'Geist-wght.woff2', '100 900'],
    ['Geist Mono', 'GeistMono-wght.woff2', '100 900'],
  ];
  return fonts
    .map(([family, file, weight]) => {
      const uri = dataUri(path.join(ROOT, 'assets', 'fonts', file), 'font/woff2');
      return `@font-face{font-family:'${family}';src:url(${uri}) format('woff2');font-weight:${weight};font-display:block;}`;
    })
    .join('\n');
}

function followPill(brand) {
  const follow = brand.follow;
  let avatar = '';
  const avatarFile = brand.avatar && path.join(ROOT, brand.avatar);
  if (avatarFile && fs.existsSync(avatarFile)) {
    const mime = avatarFile.endsWith('.png') ? 'image/png' : 'image/jpeg';
    avatar = `<img src="${dataUri(avatarFile, mime)}" alt="">`;
  } else {
    const initials = follow.name
      .split(/\s+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    avatar = `<span class="initials">${esc(initials)}</span>`;
  }
  return `<footer class="ft">
    <div class="follow"><span>${esc(follow.prefix)}</span>${avatar}<span>${esc(follow.name)} ${esc(follow.suffix)}</span></div>
    ${brand.site ? `<div class="site">${esc(brand.site)}</div>` : ''}
  </footer>`;
}

function buildPage({ spec, brand, template, capture }) {
  const duration = spec.duration || template.duration || 9000;
  const helpers = { esc, rich, anim, icon };
  const body = template.render(spec, helpers);
  const vars = [
    `--accent:${spec.accent || brand.accent}`,
    spec.titleSize ? `--title-size:${spec.titleSize}px` : '',
    spec.contentTop ? `--content-top:${spec.contentTop}px` : '',
    spec.chipTop ? `--chip-top:${spec.chipTop}px` : '',
  ]
    .filter(Boolean)
    .join(';');

  return `<!doctype html>
<html lang="en" data-duration="${duration}" data-outro="${spec.outro || 450}"${capture ? ' data-capture="1"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080">
<title>${esc(spec.title.replace(/[{}]/g, ''))}</title>
<style>
${fontFaces()}
${fs.readFileSync(path.join(__dirname, 'base.css'), 'utf8')}
${template.css}
</style>
</head>
<body>
<div class="canvas tpl-${esc(spec.template)}" style="${vars}">
  <div class="bg"></div>
  <header class="hd">
    <div class="glyph">${icon(spec.glyph || 'spark')}</div>
    <div class="hd-text">
      <h1>${rich(spec.title)}</h1>
      ${spec.subtitle ? `<p class="sub">${rich(spec.subtitle, 'b')}</p>` : ''}
    </div>
  </header>
  ${spec.chip ? `<div class="hd-chip"><i></i>${esc(spec.chip)}</div>` : ''}
  <main class="content">${body}</main>
  ${followPill(brand)}
</div>
<script>
${fs.readFileSync(path.join(__dirname, 'runtime.js'), 'utf8')}
</script>
</body>
</html>`;
}

module.exports = { buildPage, esc, rich, anim };
