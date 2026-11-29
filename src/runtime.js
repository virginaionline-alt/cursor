// Runs inside the page. Every animated value is a pure function of time, so a
// frame can be rendered for any timestamp: window.renderAt(ms).
//
// Markup contract:
//   data-at="ms" [data-dur="ms"] [data-ease="out|inout|back|linear"]
//       -> sets the CSS variable --p (0..1) on the element. What --p does is
//          decided by CSS (see the [data-a~=...] helpers in base.css).
//   data-count-to="n" [data-count-from] [data-fmt="int|dec1|dec2"]
//       -> also writes the interpolated number as text.
//   data-type="full text"
//       -> typewriter: reveals the text without changing layout.
//   data-spot="at,dur"
//       -> sets --s, a 0..1..0 pulse, for spotlight sweeps.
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
    // Near the end of the loop everything animated eases back to its start
    // state, so the loop restarts cleanly.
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

  // Opened directly in a browser: shrink to fit the screen and play on a loop.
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
