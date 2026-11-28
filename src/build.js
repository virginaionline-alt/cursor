#!/usr/bin/env node
// Usage:
//   node src/build.js                     build every post in posts/
//   node src/build.js voice-latency       build one (or several) by id
//   node src/build.js --only png          formats: png,mp4,gif,html (comma separated)
//   node src/build.js --gif-width 864     smaller GIF files
const fs = require('fs');
const path = require('path');
const { buildPage } = require('./page');
const { buildCaption } = require('./caption');
const { launch, renderPost } = require('./render');

const ROOT = path.join(__dirname, '..');
const POSTS = path.join(ROOT, 'posts');
const OUT = path.join(ROOT, 'out');

function parseArgs(argv) {
  const opts = { ids: [], formats: ['png', 'mp4', 'gif', 'html'], gifWidth: 1080, fps: 30, gifFps: 15 };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--only') opts.formats = argv[++i].split(',');
    else if (arg === '--gif-width') opts.gifWidth = Number(argv[++i]);
    else if (arg === '--fps') opts.fps = Number(argv[++i]);
    else if (arg === '--gif-fps') opts.gifFps = Number(argv[++i]);
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
    else opts.ids.push(arg.replace(/\.json$/, ''));
  }
  return opts;
}

function loadTemplate(name) {
  const file = path.join(__dirname, 'templates', `${name}.js`);
  if (!fs.existsSync(file)) {
    const known = fs.readdirSync(path.join(__dirname, 'templates')).map((f) => f.replace(/\.js$/, ''));
    throw new Error(`Unknown template "${name}". Available: ${known.join(', ')}`);
  }
  return require(file);
}

function sizeOf(file) {
  const bytes = fs.statSync(file).size;
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const brand = JSON.parse(fs.readFileSync(path.join(ROOT, 'brand.json'), 'utf8'));
  const ids = opts.ids.length
    ? opts.ids
    : fs.readdirSync(POSTS).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')).sort();
  if (!ids.length) throw new Error('No posts found in posts/.');

  const needsBrowser = opts.formats.some((f) => ['png', 'mp4', 'gif'].includes(f));
  const browser = needsBrowser ? await launch() : null;
  try {
    for (const id of ids) {
      const specFile = path.join(POSTS, `${id}.json`);
      if (!fs.existsSync(specFile)) throw new Error(`No such post: posts/${id}.json`);
      const spec = { id, ...JSON.parse(fs.readFileSync(specFile, 'utf8')) };
      const template = loadTemplate(spec.template);
      const outDir = path.join(OUT, id);
      fs.mkdirSync(outDir, { recursive: true });
      const started = Date.now();
      const made = [];

      if (opts.formats.includes('html')) {
        // Self-contained preview that plays in any browser.
        fs.writeFileSync(path.join(outDir, 'preview.html'), buildPage({ spec, brand, template, capture: false }));
        made.push('preview.html');
      }
      const caption = buildCaption(spec.caption, brand);
      if (caption) {
        fs.writeFileSync(path.join(outDir, 'caption.txt'), caption);
        made.push('caption.txt');
      }
      if (browser) {
        const outputs = await renderPost({
          browser,
          html: buildPage({ spec, brand, template, capture: true }),
          outDir,
          fps: opts.fps,
          gifFps: opts.gifFps,
          gifWidth: opts.gifWidth,
          formats: opts.formats,
        });
        for (const file of Object.values(outputs)) made.push(`${path.basename(file)} (${sizeOf(file)})`);
      }
      console.log(`${id}: ${made.join(', ')} in ${((Date.now() - started) / 1000).toFixed(1)}s`);
    }
  } finally {
    if (browser) await browser.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
