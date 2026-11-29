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
