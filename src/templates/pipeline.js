// "pipeline" — steps in a row, each with its own screen, joined by a rail
// that lights up as the work moves along, and a log of one example run below.

const css = `
.tpl-pipeline .content { display: grid; grid-template-rows: 60px 286px 58px 1fr; }
.pl-cols { display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: 14px; }

.pl-chip { display: flex; align-items: center; gap: 12px; padding: 0 12px; border-radius: 18px; border: 1.5px solid var(--line);
  background: #0c0e14; font-family: var(--display); font-weight: 700; font-size: 25px; letter-spacing: -0.01em; }
.pl-chip .num { width: 38px; height: 38px; border-radius: 11px; font-size: 22px; }

.pl-screens { padding-top: 26px; }
.pl-screen { position: relative; display: flex; flex-direction: column; padding: 18px 18px 20px; border-radius: 6px 6px 20px 20px;
  border: 1.5px solid color-mix(in srgb, var(--c) 38%, transparent); border-top: 3px solid var(--c);
  background: linear-gradient(180deg, color-mix(in srgb, var(--c) 9%, #0b0d12), #0a0c11); }
.pl-screen::before { content: ''; position: absolute; left: 50%; top: -29px; width: 2px; height: 26px; background: var(--c); opacity: 0.7; }
.pl-screen .say { font-family: var(--mono); font-size: 19.5px; line-height: 1.34; color: var(--ink); }
.pl-screen .say::before { content: '› '; color: var(--c); }
.pl-screen .key { margin-top: auto; padding-top: 14px; border-top: 1px solid var(--line);
  font-family: var(--display); font-weight: 760; font-size: 33px; line-height: 1.05; letter-spacing: -0.02em; color: var(--c); }
.pl-screen .note { margin-top: 6px; min-height: calc(var(--note-lines, 1) * 1.22em); font-size: 19.5px; line-height: 1.22; color: var(--ink-2); }

.pl-rail { position: relative; height: 100%; }
.pl-rail .line { position: absolute; left: calc(100% / var(--n) / 2); right: calc(100% / var(--n) / 2); top: 50%; height: 4px; margin-top: -2px;
  border-radius: 2px; background: #1b1f29; }
.pl-rail .line i { display: block; height: 100%; width: calc(var(--p, 1) * 100%); border-radius: 2px;
  background: linear-gradient(90deg, var(--sky), var(--violet), var(--amber), var(--mint)); background-size: var(--full) 100%;
  box-shadow: 0 0 16px 1px color-mix(in srgb, var(--accent) 70%, transparent); }
.pl-rail .stops { position: absolute; inset: 0; }
.pl-stop { display: grid; place-items: center; }
.pl-stop i { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--c); color: #071018;
  box-shadow: 0 0 0 6px var(--bg), 0 0 26px var(--c); }
.pl-stop svg { width: 19px; height: 19px; stroke-width: 2.6; }

.pl-log { display: flex; flex-direction: column; padding: 22px 28px 20px; }
.pl-log .top { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.pl-log h2 { margin: 0; font-family: var(--display); font-weight: 700; font-size: 31px; letter-spacing: -0.01em; }
.pl-log .lines { flex: 1; display: grid; }
.pl-line { display: grid; grid-template-columns: 40px 168px 1fr; gap: 14px; align-items: center; border-bottom: 1px solid var(--line); }
.pl-line .dir { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px;
  background: color-mix(in srgb, var(--c) 15%, transparent); color: var(--c); }
.pl-line .dir svg { width: 22px; height: 22px; }
.pl-line .dir.in svg { transform: rotate(180deg); }
.pl-line .who { font-family: var(--mono); font-size: 18px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--c); }
.pl-line .what { font-size: 23px; line-height: 1.22; color: var(--ink); }
.pl-meter { display: flex; align-items: center; gap: 16px; padding-top: 16px; }
.pl-meter .label { flex: none; }
.pl-meter .track { position: relative; flex: 1; height: 14px; border-radius: 7px; background: #1b1f29; overflow: hidden; }
.pl-meter .track i { position: absolute; top: 0; bottom: 0; border-radius: 7px; }
.pl-meter .a { left: 0; background: var(--amber); }
.pl-meter .b { left: var(--from); background: var(--mint); }
.pl-meter .state { position: relative; flex: none; width: 150px; height: 26px; font-family: var(--mono); font-size: 18px; letter-spacing: 0.08em; }
.pl-meter .state > span { position: absolute; right: 0; top: 0; white-space: nowrap; }
.pl-meter .working { color: var(--amber); }
.pl-meter .verified { color: var(--mint); }
`;

function render(spec, h) {
  const d = spec.data;
  const n = d.steps.length;
  const step = 1900;
  const base = (i) => 400 + i * step;

  const chips = d.steps
    .map((s, i) => `<div class="pl-chip c-${s.color}" data-spot="${base(i)},${step}"><div class="num">${i + 1}</div>${h.esc(s.name)}</div>`)
    .join('');

  const screens = d.steps
    .map((s, i) => `<div class="pl-screen c-${s.color}">
        <div class="say" data-at="${base(i) + 100}" data-dur="800" data-ease="linear" data-type="${h.esc(s.line)}">${h.esc(s.line)}</div>
        <div class="key" ${h.anim('rise', base(i) + 850, 420)}>${h.esc(s.key)}</div>
        <div class="note" ${h.anim('fade', base(i) + 1000, 420)}>${h.esc(s.keyNote)}</div>
      </div>`)
    .join('');

  const stops = d.steps
    .map((s, i) => `<div class="pl-stop c-${s.color}"><i ${h.anim('pop', base(i), 420, 'back')}>${h.icon(s.icon)}</i></div>`)
    .join('');
  // The rail reaches stop i at base(i): linear across the gaps between stops.
  const rail = `<div class="pl-rail">
    <div class="line"><i style="--full:${(968 * (n - 1)) / n}px" data-at="${base(0)}" data-dur="${(n - 1) * step}" data-ease="linear"></i></div>
    <div class="stops pl-cols" style="--n:${n}">${stops}</div>
  </div>`;

  const lines = d.log.lines
    .map((line, i) => {
      const color = d.steps[i] ? d.steps[i].color : 'accent';
      return `<div class="pl-line c-${color}">
        <div class="dir ${line.dir === 'in' ? 'in' : 'out'}" ${h.anim('pop', base(i) + 450, 400, 'back')}>${h.icon('arrow')}</div>
        <div class="who" ${h.anim('fade', base(i) + 450, 400)}>${h.esc(line.label)}</div>
        <div class="what" data-at="${base(i) + 650}" data-dur="800" data-ease="linear" data-type="${h.esc(line.text)}">${h.esc(line.text)}</div>
      </div>`;
    })
    .join('');

  const m = d.log.meter;
  const from = Math.round(m.value * 100);
  const progressAt = base(Math.max(0, n - 2)) + 650;
  const doneAt = base(n - 1) + 650;
  const meter = `<div class="pl-meter">
    <div class="label">${h.esc(m.label)}</div>
    <div class="track">
      <i class="a" style="--w:${from}%" ${h.anim('bar', progressAt, 900)}></i>
      <i class="b" style="--from:0%;--w:100%" ${h.anim('bar', doneAt, 700)}></i>
    </div>
    <div class="state">
      <span ${h.anim('fadeout', doneAt, 300)}><span class="working" ${h.anim('fade', progressAt, 400)}>${h.esc(m.working)}</span></span>
      <span class="verified" ${h.anim('fade', doneAt + 300, 400)}>${h.esc(m.done)}</span>
    </div>
  </div>`;

  return `
  <div class="pl-cols" style="--n:${n}">${chips}</div>
  <div class="pl-cols pl-screens" style="--n:${n};--note-lines:${d.noteLines || 1}">${screens}</div>
  <div style="--n:${n}">${rail}</div>
  <section class="card pl-log">
    <div class="top"><h2>${h.esc(d.log.title)}</h2><div class="label">${h.esc(d.log.tag)}</div></div>
    <div class="lines">${lines}</div>
    ${meter}
  </section>`;
}

module.exports = { css, render, duration: 10800 };
