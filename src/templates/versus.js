// "versus" — two options compared check by check, a pilot row, and a verdict.

const css = `
.tpl-versus .content { display: grid; grid-template-rows: 66px repeat(3, 1fr) 148px 112px; gap: 14px; }
.vs-grid { display: grid; grid-template-columns: 292px 1fr 1fr; gap: 14px; min-height: 0; }

.vs-head .label { align-self: center; padding-left: 6px; }
.vs-side { display: flex; align-items: center; gap: 14px; padding: 0 18px; border-radius: 20px;
  border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
  background: color-mix(in srgb, var(--c) 9%, #0c0f15);
  font-family: var(--display); font-weight: 700; font-size: 30px; }
.vs-side .tile { width: 44px; height: 44px; border-radius: 13px; }
.vs-side .tile svg { width: 25px; height: 25px; }

.vs-check { display: flex; flex-direction: column; justify-content: center; padding: 0 6px; }
.vs-check .top { display: flex; align-items: center; gap: 14px; }
.vs-check .name { font-family: var(--display); font-weight: 720; font-size: 33px; letter-spacing: -0.01em; }
.vs-check .q { margin-top: 10px; font-size: 21px; line-height: 1.28; color: var(--ink-2); }

.vs-cell { height: 100%; padding: 20px 22px; display: flex; flex-direction: column; border-radius: 22px;
  border: 1.5px solid color-mix(in srgb, var(--c) calc(var(--p, 1) * var(--win, 0) * 100%), var(--line));
  background: linear-gradient(180deg, rgba(20, 24, 33, 0.92), rgba(11, 13, 18, 0.92));
  box-shadow: 0 0 calc(var(--p, 1) * var(--win, 0) * 46px) -10px var(--c); }
.vs-cell .txt { font-size: 24px; line-height: 1.24; color: var(--ink-2); }
.vs-cell.win .txt { color: var(--ink); font-weight: 500; }
.vs-cell .fit { margin-top: auto; display: inline-flex; align-self: flex-start; align-items: center; gap: 8px; height: 34px; padding: 0 14px 0 10px;
  border-radius: 999px; background: var(--c); color: #071018; font-family: var(--mono); font-weight: 600; font-size: 15px; letter-spacing: 0.1em; }
.vs-cell .fit svg { width: 18px; height: 18px; stroke-width: 3; }
.vs-cell .meh { margin-top: auto; font-family: var(--mono); font-size: 15px; letter-spacing: 0.1em; color: var(--ink-3); }

.vs-pilot { display: grid; grid-template-columns: 292px 1fr; gap: 14px; align-items: center; padding: 0 24px 0 22px; }
.vs-pilot .name { font-family: var(--display); font-weight: 720; font-size: 33px; }
.vs-pilot .top { display: flex; align-items: center; gap: 14px; }
.vs-pilot .q { margin-top: 8px; font-size: 21px; line-height: 1.25; color: var(--ink-2); }
.vs-pilot .chips { display: flex; flex-wrap: wrap; gap: 10px; }
.vs-chip { display: flex; align-items: center; gap: 9px; height: 46px; padding: 0 18px 0 12px; border-radius: 999px;
  border: 1px solid var(--line-2); background: #0b0d12; font-size: 22px; font-weight: 500; }
.vs-chip svg { width: 22px; height: 22px; padding: 3px; border-radius: 50%; background: var(--mint); color: #071018; stroke-width: 3.2; }

.vs-verdict { display: flex; align-items: center; gap: 26px; padding: 0 30px; }
.vs-verdict .label { flex: none; width: 110px; line-height: 1.5; }
.vs-verdict p { margin: 0; font-family: var(--display); font-weight: 740; font-size: 35px; line-height: 1.22; letter-spacing: -0.015em; }
`;

function render(spec, h) {
  const d = spec.data;
  const [a, b] = d.sides;
  const sides = [a, b];

  const head = `<div class="vs-grid vs-head">
    <div class="label">${h.esc(d.checkLabel || 'The check')}</div>
    ${sides.map((s) => `<div class="vs-side c-${s.color}"><div class="tile">${h.icon(s.icon)}</div>${h.esc(s.name)}</div>`).join('')}
  </div>`;

  const rows = d.rows
    .map((row, i) => {
      const at = 500 + i * 1500;
      const cells = row.cells
        .map((text, side) => {
          const win = row.winner === side;
          const tag = win
            ? `<div class="fit" ${h.anim('pop', at + 950, 420, 'back')}>${h.icon('check')}${h.esc(d.winLabel || 'BETTER FIT')}</div>`
            : `<div class="meh" ${h.anim('fade', at + 950, 420)}>${h.esc(row.loserNote || '')}</div>`;
          return `<div ${h.anim('rise', at + 200 + side * 160, 480)}>
            <div class="vs-cell c-${sides[side].color}${win ? ' win' : ''}" style="--win:${win ? 1 : 0}" data-at="${at + 850}" data-dur="500">
              <div class="txt">${h.esc(text)}</div>${tag}
            </div>
          </div>`;
        })
        .join('');
      return `<div class="vs-grid">
        <div class="vs-check" ${h.anim('rise', at, 480)}>
          <div class="top"><div class="num">${i + 1}</div><div class="name">${h.esc(row.name)}</div></div>
          <div class="q">${h.esc(row.question)}</div>
        </div>
        ${cells}
      </div>`;
    })
    .join('');

  const pilotAt = 500 + d.rows.length * 1500 + 200;
  const pilot = `<section class="card vs-pilot" ${h.anim('rise', pilotAt, 480)}>
    <div>
      <div class="top"><div class="num">${d.rows.length + 1}</div><div class="name">${h.esc(d.pilot.name)}</div></div>
      <div class="q">${h.esc(d.pilot.text)}</div>
    </div>
    <div class="chips">${d.pilot.steps
      .map((step, i) => `<div class="vs-chip" ${h.anim('pop', pilotAt + 350 + i * 260, 420, 'back')}>${h.icon('check')}${h.esc(step)}</div>`)
      .join('')}</div>
  </section>`;

  let markIndex = 0;
  const verdictAt = pilotAt + 1500;
  const verdictText = h.esc(d.verdict.text).replace(/\{([^}]*)\}/g, (_, words) => {
    const at = verdictAt + markIndex * 520;
    markIndex += 1;
    return `<span class="mark" data-at="${at}" data-dur="520">${words}</span>`;
  });
  const verdict = `<section class="card vs-verdict">
    <div class="label">${h.esc(d.verdict.label)}</div>
    <p>${verdictText}</p>
  </section>`;

  return head + rows + pilot + verdict;
}

module.exports = { css, render, duration: 10500 };
