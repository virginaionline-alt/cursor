// "list" — a ranked list (tools, repos, courses). Each row has a monogram
// tile, a name with a tag, one line of text and a number with a bar. A strip
// at the bottom adds the numbers up.

const css = `
.tpl-list .content { display: flex; flex-direction: column; gap: 12px; }
.li-rows { flex: 1; display: grid; grid-auto-rows: 1fr; gap: 12px; min-height: 0; }

.li-row { display: grid; grid-template-columns: 34px 60px 1fr 196px; gap: 16px; align-items: center; padding: 0 24px 0 20px;
  border-radius: 22px; border: 1.5px solid var(--line);
  background: linear-gradient(180deg, rgba(20, 24, 33, 0.92), rgba(11, 13, 18, 0.92)); }
.li-rank { font-family: var(--mono); font-size: 19px; color: var(--ink-3); }
.li-mono { display: grid; place-items: center; width: 60px; height: 60px; border-radius: 17px;
  background: color-mix(in srgb, var(--c) 18%, #0c0f15); border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
  color: var(--c); font-family: var(--display); font-weight: 780; font-size: 25px; letter-spacing: -0.03em; }
.li-top { display: flex; align-items: center; gap: 12px; }
.li-name { font-family: var(--display); font-weight: 730; font-size: 31px; line-height: 1.1; letter-spacing: -0.015em; }
.li-tag { height: 26px; padding: 0 10px; display: grid; place-items: center; border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); color: var(--c);
  font-family: var(--mono); font-size: 13.5px; letter-spacing: 0.12em; }
.li-text { margin-top: 5px; font-size: 21px; line-height: 1.22; color: var(--ink-2); }

.li-val { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
.li-num { display: flex; align-items: center; gap: 8px; font-family: var(--mono); font-weight: 500; font-size: 28px; }
.li-num svg { width: 22px; height: 22px; color: var(--amber); fill: var(--amber); }
.li-num small { margin-left: -6px; font-size: 28px; }
.li-bar { width: 100%; height: 8px; border-radius: 4px; background: #1b1f29; }
.li-bar i { display: block; height: 100%; border-radius: 4px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 55%, #0b0d12), var(--c)); }

.li-sum { display: flex; align-items: center; gap: 18px; height: 74px; padding: 0 26px; flex: none; }
.li-sum .n { display: flex; align-items: center; gap: 10px; font-family: var(--display); font-weight: 780; font-size: 40px; letter-spacing: -0.02em; color: var(--accent); }
.li-sum .n svg { width: 28px; height: 28px; fill: var(--accent); }
.li-sum .n small { margin-left: -8px; font-size: 40px; }
.li-sum .src { margin-left: auto; text-align: right; }
`;

function numberAttrs(value) {
  const whole = Number.isInteger(value) || value >= 100;
  return `data-count-to="${value}" data-fmt="${whole ? 'int' : 'dec1'}"`;
}

function render(spec, h) {
  const d = spec.data;
  const stagger = d.stagger || 520;
  const max = Math.max(...d.rows.map((row) => row.value));
  const sum = d.rows.reduce((total, row) => total + row.value, 0);

  const rows = d.rows
    .map((row, i) => {
      const at = 400 + i * stagger;
      const width = Math.max(4, (row.value / max) * 100);
      return `<div ${h.anim('rise', at, 450)}>
        <div class="li-row c-${row.color}" style="height:100%" data-spot="${at},${stagger + 500}">
          <div class="li-rank">${String(i + 1).padStart(2, '0')}</div>
          <div class="li-mono">${h.esc(row.mark)}</div>
          <div>
            <div class="li-top"><div class="li-name">${h.esc(row.name)}</div>${row.tag ? `<div class="li-tag">${h.esc(row.tag)}</div>` : ''}</div>
            <div class="li-text">${h.esc(row.text)}</div>
          </div>
          <div class="li-val">
            <div class="li-num">${h.icon('star')}<span data-at="${at + 100}" data-dur="750" ${numberAttrs(row.value)}>${row.value}</span><small>${h.esc(d.suffix || '')}</small></div>
            <div class="li-bar"><i style="--w:${width}%" ${h.anim('bar', at + 100, 750)}></i></div>
          </div>
        </div>
      </div>`;
    })
    .join('');

  // Totals of 1,000 or more (in thousands) read better as millions.
  const big = d.suffix === 'k' && sum >= 1000;
  const totalValue = big ? sum / 1000 : sum;
  const totalAttrs = big ? `data-count-to="${totalValue.toFixed(2)}" data-fmt="dec2"` : numberAttrs(Math.round(sum));
  const totalDur = d.rows.length * stagger + 500;

  return `
  <div class="li-rows">${rows}</div>
  <section class="card li-sum">
    <div class="label">${h.esc(d.total.label)}</div>
    <div class="n">${h.icon('star')}<span data-at="400" data-dur="${totalDur}" data-ease="inout" ${totalAttrs}>${big ? totalValue.toFixed(2) : Math.round(sum)}</span><small>${big ? 'M' : h.esc(d.suffix || '')}</small></div>
    <div class="label src">${h.esc(d.total.note || '')}</div>
  </section>`;
}

module.exports = { css, render, duration: 9800 };
