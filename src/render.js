const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const WIDTH = 1080;
const HEIGHT = 1350;

function ffmpeg(args) {
  const result = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { encoding: 'utf8' });
  if (result.error) throw new Error(`Could not run ffmpeg: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`ffmpeg failed:\n${result.stderr}`);
}

async function launch() {
  let playwright;
  try {
    playwright = require('playwright');
  } catch (err) {
    throw new Error('Playwright is not installed. Run "npm install" first.');
  }
  // CHROMIUM_PATH lets you point at an existing Chrome/Chromium build.
  const executablePath = process.env.CHROMIUM_PATH || undefined;
  return playwright.chromium.launch({ executablePath });
}

// Renders one post. `formats` is any of: png, mp4, gif.
async function renderPost({ browser, html, outDir, fps = 30, gifFps = 15, gifWidth = 1080, formats }) {
  const want = new Set(formats);
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (errors.length) throw new Error(`Page script error: ${errors.join('; ')}`);

  const duration = await page.evaluate(() => window.__duration);
  const holdTime = await page.evaluate(() => window.__holdTime);
  const canvas = page.locator('.canvas');
  const outputs = {};

  if (want.has('png')) {
    await page.evaluate((t) => window.renderAt(t), holdTime);
    outputs.png = path.join(outDir, 'poster.png');
    await canvas.screenshot({ path: outputs.png });
  }

  if (want.has('mp4') || want.has('gif')) {
    const frameDir = fs.mkdtempSync(path.join(os.tmpdir(), 'frames-'));
    try {
      const total = Math.round((duration / 1000) * fps);
      for (let i = 0; i < total; i += 1) {
        await page.evaluate((t) => window.renderAt(t), (i * 1000) / fps);
        await canvas.screenshot({ path: path.join(frameDir, `f_${String(i).padStart(5, '0')}.png`) });
      }
      const input = ['-framerate', String(fps), '-i', path.join(frameDir, 'f_%05d.png')];

      if (want.has('mp4')) {
        // Two loops, so the clip is comfortably longer than a few seconds.
        outputs.mp4 = path.join(outDir, 'post.mp4');
        ffmpeg([
          '-stream_loop', '1', ...input,
          '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
          '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
          outputs.mp4,
        ]);
      }

      if (want.has('gif')) {
        outputs.gif = path.join(outDir, 'post.gif');
        const filter =
          `fps=${gifFps},scale=${gifWidth}:-1:flags=lanczos,split[a][b];` +
          '[a]palettegen=max_colors=255:stats_mode=diff[p];' +
          '[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle';
        ffmpeg([...input, '-filter_complex', filter, '-loop', '0', outputs.gif]);
      }
    } finally {
      fs.rmSync(frameDir, { recursive: true, force: true });
    }
  }

  await context.close();
  return outputs;
}

module.exports = { launch, renderPost, WIDTH, HEIGHT };
