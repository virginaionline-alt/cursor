// "rules" — a numbered list of rules. Each rule shows the weak version being
// struck out and the better version typed in.

const css = `
.tpl-rules .content { display: grid; grid-auto-rows: 1fr; gap: 16px; }
.ru-rail { position: absolute; left: 22px; top: 30px; bottom: 30px; width: 2px; background: var(--line); }
.ru-rail i { display: block; width: 100%; height: calc(var(--p, 1) * 100%); background: linear-gradient(var(--accent), var(--mint)); box-shadow: 0 0 14px var(--accent); }

.ru-row { position: relative; display: grid; grid-template-columns: 46px 1fr; gap: 18px; align-items: center; min-height: 0; }
.ru-row .num { box-shadow: 0 0 0 7px var(--bg); }
.ru-card { height: 100%; display: grid; grid-template-columns: 286px 1fr; gap: 24px; align-items: center; padding: 20px 22px 20px 26px;
  border-radius: 24px; border: 1.5px solid var(--line);
  background: linear-gradient(180deg, rgba(20, 24, 33, 0.92), rgba(11, 13, 18, 0.92)); }
.ru-card .head { display: flex; align-items: center; gap: 14px; }
.ru-card .name { font-family: var(--display); font-weight: 720; font-size: 32px; letter-spacing: -0.01em; }
.ru-card .text { margin-top: 12px; font-size: 22px; line-height: 1.27; color: var(--ink-2); }

.ru-say { align-self: stretch; display: flex; flex-direction: column; justify-content: center; gap: 12px; padding: 14px 20px;
  border-radius: 18px; border: 1px solid var(--line); background: #090b10; }
.ru-say .where { font-family: var(--mono); font-size: 14px; letter-spacing: 0.16em; color: var(--ink-3); }
.ru-line { display: grid; grid-template-columns: 30px 1fr; gap: 12px; align-items: start; font-size: 23px; line-height: 1.26; }
.ru-line .ic { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; }
.ru-line .ic svg { width: 18px; height: 18px; stroke-width: 3; }
.ru-line.bad .ic { background: color-mix(in srgb, var(--bad) 20%, transparent); color: var(--bad); }
.ru-line.good .ic { background: var(--ok); color: #071018; }
.ru-line.bad .t span { color: var(--ink-2);
  background: linear-gradient(var(--bad), var(--bad)) no-repeat left 58% / calc(var(--p, 1) * 100%) 2px; }
.ru-line.good .t { color: var(--ink); font-weight: 500; }
`;

function render(spec, h) {
  const d = spec.data;
  const step = 1900;
  const rows = d.rows
    .map((row, i) => {
      const at = 400 + i * step;
      return `<div class="ru-row c-${row.color}">
        <div class="num" ${h.anim('pop', at, 420, 'back')}>${i + 1}</div>
        <div class="ru-card" data-spot="${at},${step}">
          <div ${h.anim('rise', at, 480)}>
            <div class="head"><div class="tile">${h.icon(row.icon)}</div><div class="name">${h.esc(row.name)}</div></div>
            <div class="text">${h.esc(row.text)}</div>
          </div>
          <div class="ru-say">
            <div class="where">${h.esc(row.where || '')}</div>
            <div class="ru-line bad" ${h.anim('fade', at + 300, 380)}>
              <div class="ic">${h.icon('x')}</div>
              <div class="t"><span data-at="${at + 800}" data-dur="420">${h.esc(row.bad)}</span></div>
            </div>
            <div class="ru-line good">
              <div class="ic" ${h.anim('pop', at + 1050, 380, 'back')}>${h.icon('check')}</div>
              <div class="t" data-at="${at + 1100}" data-dur="650" data-ease="linear" data-type="${h.esc(row.good)}">${h.esc(row.good)}</div>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join('');
  const railDur = d.rows.length * step;
  return `<div class="ru-rail"><i data-at="400" data-dur="${railDur}" data-ease="linear"></i></div>${rows}`;
}

module.exports = { css, render, duration: 10800 };
