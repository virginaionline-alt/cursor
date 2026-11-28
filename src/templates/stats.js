// "stats" — a dashboard: one hero number, a gauge, a stage-by-stage
// breakdown, and a closing strip with two review numbers and a one-line rule.

const css = `
.tpl-stats .content { display: grid; grid-template-rows: 318px 1fr 186px; gap: 18px; }
.tpl-stats .row { display: grid; gap: 18px; min-height: 0; }
.tpl-stats .row-top { grid-template-columns: 1.42fr 1fr; }
.tpl-stats .row-end { grid-template-columns: 1.12fr 1fr; }

.st-hero { padding: 28px 32px; display: flex; flex-direction: column; }
.st-hero .big { display: flex; align-items: baseline; gap: 14px; margin-top: 10px; color: var(--accent);
  font-family: var(--display); font-weight: 780; font-size: 138px; line-height: 0.95; letter-spacing: -0.035em; }
.st-hero .big small { font-size: 52px; color: var(--ink); letter-spacing: -0.01em; }
.st-hero .note { margin-top: 8px; font-size: 23px; color: var(--ink-2); }
.st-hero .segs { display: flex; gap: 6px; margin-top: auto; height: 16px; }
.st-hero .seg { height: 100%; border-radius: 8px; background: #1b1f29; overflow: hidden; }
.st-hero .seg i { display: block; height: 100%; border-radius: 8px; background: var(--c); }

.st-gauge { padding: 28px 28px 22px; display: flex; flex-direction: column; align-items: center; }
.st-gauge .label { align-self: flex-start; }
.st-gauge .dial { position: relative; width: 300px; height: 176px; margin-top: 24px; }
.st-gauge svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.st-gauge .track { stroke: #1f232d; }
.st-gauge .val { stroke: var(--accent); stroke-dasharray: 1; stroke-dashoffset: calc(1 - var(--p, 1) * var(--v)); }
.st-gauge .tick { stroke: var(--ink); stroke-width: 3; }
.st-gauge .tick-label { fill: var(--ink-2); font-family: var(--mono); font-size: 14px; letter-spacing: 0.12em; }
.st-gauge .end { fill: var(--ink-3); font-family: var(--mono); font-size: 15px; }
.st-gauge .read { position: absolute; left: 0; right: 0; bottom: 30px; text-align: center; }
.st-gauge .read b { font-family: var(--display); font-weight: 780; font-size: 58px; line-height: 0.9; letter-spacing: -0.03em; }
.st-gauge .read span { margin-left: 3px; font-family: var(--display); font-weight: 700; font-size: 30px; color: var(--ink-2); }
.st-gauge .pill { margin-top: auto; padding: 9px 22px; border-radius: 999px; background: var(--accent); color: var(--accent-ink);
  font-family: var(--display); font-weight: 700; font-size: 22px; }

.st-break { padding: 24px 30px 14px; display: flex; flex-direction: column; }
.st-break .top { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 18px; border-bottom: 1px solid var(--line); }
.st-break h2 { margin: 0; font-family: var(--display); font-weight: 700; font-size: 33px; letter-spacing: -0.01em; }
.st-break .rows { flex: 1; display: grid; }
.st-break .r { display: grid; grid-template-columns: 56px 258px 1fr 132px; gap: 18px; align-items: center; border-bottom: 1px solid var(--line); }
.st-break .r:last-child { border-bottom: 0; }
.st-break .name { font-family: var(--display); font-weight: 650; font-size: 28px; line-height: 1.1; }
.st-break .desc { margin-top: 3px; font-size: 20px; line-height: 1.2; color: var(--ink-2); }
.st-break .track { position: relative; height: 22px; border-radius: 11px; background: #1b1f29; }
.st-break .fill { position: absolute; top: 0; bottom: 0; left: var(--x); border-radius: 11px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 62%, #0b0d12), var(--c));
  box-shadow: 0 0 22px -4px color-mix(in srgb, var(--c) 80%, transparent); }
.st-break .v { text-align: right; font-family: var(--mono); font-weight: 500; font-size: 29px; }
.st-break .v small { margin-left: 6px; font-size: 17px; color: var(--ink-2); }

.st-review { padding: 24px 30px; display: flex; flex-direction: column; }
.st-review .pair { margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.st-review .n { font-family: var(--display); font-weight: 760; font-size: 54px; line-height: 1; letter-spacing: -0.025em; }
.st-review .n small { margin-left: 6px; font-size: 25px; color: var(--ink-2); letter-spacing: 0; }
.st-review .t { margin-top: 7px; font-size: 21px; color: var(--ink-2); }
.st-review .item + .item { padding-left: 22px; border-left: 1px solid var(--line); }

.st-quote { padding: 24px 30px; display: flex; flex-direction: column; }
.st-quote p { margin: auto 0 0; font-family: var(--display); font-weight: 760; font-size: 44px; line-height: 1.18; letter-spacing: -0.02em; }
`;

function gauge(g, h) {
  const cx = 150;
  const cy = 142;
  const r = 108;
  const point = (f, radius) => [cx - radius * Math.cos(Math.PI * f), cy - radius * Math.sin(Math.PI * f)];
  const arc = `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const fraction = Math.max(0, Math.min(1, g.value / g.max));
  let mark = '';
  if (g.markAt !== undefined) {
    const f = g.markAt / g.max;
    const [x1, y1] = point(f, r + 16);
    const [x2, y2] = point(f, r + 28);
    const [tx, ty] = point(f, r + 38);
    mark = `<line class="tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
      <text class="tick-label" x="${tx}" y="${ty}" text-anchor="middle">${h.esc(g.markLabel || '')}</text>`;
  }
  return `<div class="dial">
    <svg viewBox="0 0 300 176">
      <path class="track" d="${arc}" fill="none" stroke-width="22" stroke-linecap="round"/>
      <path class="val" d="${arc}" pathLength="1" fill="none" stroke-width="22" stroke-linecap="round" style="--v:${fraction}" data-at="500" data-dur="1500"/>
      ${mark}
      <text class="end" x="${cx - r}" y="${cy + 31}" text-anchor="middle">${h.esc(g.minLabel || '0')}</text>
      <text class="end" x="${cx + r}" y="${cy + 31}" text-anchor="middle">${h.esc(g.maxLabel || String(g.max))}</text>
    </svg>
    <div class="read"><b data-at="500" data-dur="1500" data-count-to="${g.value}" data-fmt="${g.fmt || 'int'}">${g.value}</b><span>${h.esc(g.unit || '')}</span></div>
  </div>`;
}

function render(spec, h) {
  const d = spec.data;
  const rows = d.breakdown.rows;
  const total = rows.reduce((sum, row) => sum + row.value, 0);

  const segs = rows
    .map((row, i) => `<div class="seg c-${row.color}" style="flex:${row.value}"><i ${h.anim('bar', 300 + i * 420, 620)}></i></div>`)
    .join('');

  let offset = 0;
  const breakdown = rows
    .map((row, i) => {
      const at = 2300 + i * 780;
      const x = (offset / total) * 100;
      const w = (row.value / total) * 100;
      offset += row.value;
      return `<div class="r c-${row.color}">
        <div class="tile" ${h.anim('pop', at, 450, 'back')}>${h.icon(row.icon)}</div>
        <div ${h.anim('fade', at, 450)}><div class="name">${h.esc(row.name)}</div><div class="desc">${h.esc(row.desc)}</div></div>
        <div class="track"><div class="fill" style="--x:${x}%;--w:${w}%" ${h.anim('bar', at + 150, 680)}></div></div>
        <div class="v"><span data-at="${at + 150}" data-dur="680" data-count-to="${row.value}">${row.value}</span><small>${h.esc(d.breakdown.unit)}</small></div>
      </div>`;
    })
    .join('');

  const reviewAt = 2300 + rows.length * 780 + 250;
  const review = d.review.items
    .map((item, i) => `<div class="item" ${h.anim('rise', reviewAt + i * 320, 500)}>
        <div class="n"><span data-at="${reviewAt + i * 320}" data-dur="800" data-count-to="${item.value}">${item.value}</span><small>${h.esc(item.unit)}</small></div>
        <div class="t">${h.esc(item.text)}</div>
      </div>`)
    .join('');

  let markIndex = 0;
  const quoteAt = reviewAt + 1100;
  const quote = h.esc(d.quote.text).replace(/\{([^}]*)\}/g, (_, word) => {
    const at = quoteAt + markIndex * 480;
    markIndex += 1;
    return `<span class="mark" data-at="${at}" data-dur="520">${word}</span>`;
  });

  return `
  <div class="row row-top">
    <section class="card st-hero">
      <div class="label">${h.esc(d.hero.label)}</div>
      <div class="big"><span data-at="300" data-dur="1500" data-count-to="${d.hero.value}">${d.hero.value}</span><small>${h.esc(d.hero.unit)}</small></div>
      <div class="note">${h.esc(d.hero.note)}</div>
      <div class="segs">${segs}</div>
    </section>
    <section class="card st-gauge">
      <div class="label">${h.esc(d.gauge.label)}</div>
      ${gauge(d.gauge, h)}
      <div class="pill" ${h.anim('pop', 1900, 450, 'back')}>${h.esc(d.gauge.pill)}</div>
    </section>
  </div>
  <section class="card st-break">
    <div class="top"><h2>${h.esc(d.breakdown.title)}</h2><div class="label">${h.esc(d.breakdown.tag)}</div></div>
    <div class="rows">${breakdown}</div>
  </section>
  <div class="row row-end">
    <section class="card st-review">
      <div class="label">${h.esc(d.review.label)}</div>
      <div class="pair">${review}</div>
    </section>
    <section class="card st-quote">
      <div class="label">${h.esc(d.quote.label)}</div>
      <p>${quote}</p>
    </section>
  </div>`;
}

module.exports = { css, render, duration: 9500 };
