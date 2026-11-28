// "duo" — two big cards that explain two things side by side (one above the
// other), each with a command bar, bullets, a "use it when" note and a small
// panel, followed by two short closing cards.

const css = `
.tpl-duo .content { display: grid; grid-template-rows: 1fr 1fr 112px; gap: 16px; }

.du-card { display: flex; flex-direction: column; padding: 22px 26px; min-height: 0; border-width: 1.5px; }
.du-head { display: flex; align-items: center; gap: 16px; }
.du-head .name { font-family: var(--display); font-weight: 740; font-size: 37px; letter-spacing: -0.015em; }
.du-head .tag { margin-left: auto; font-family: var(--mono); font-weight: 500; font-size: 16px; letter-spacing: 0.18em; color: var(--c); }

.du-bar { display: flex; align-items: center; gap: 16px; height: 54px; margin-top: 16px; padding: 0 12px 0 18px; border-radius: 15px;
  border: 1px solid var(--line); background: #090b10; }
.du-bar .dots { display: flex; gap: 7px; }
.du-bar .dots i { width: 11px; height: 11px; border-radius: 50%; }
.du-bar .dots i:nth-child(1) { background: #ff5f57; }
.du-bar .dots i:nth-child(2) { background: #febc2e; }
.du-bar .dots i:nth-child(3) { background: #28c840; }
.du-bar .code { flex: 1; font-family: var(--mono); font-size: 22px; white-space: nowrap; }
.du-bar .code b { color: var(--c); font-weight: 600; }
.du-bar .chip { height: 32px; padding: 0 12px; display: grid; place-items: center; border-radius: 9px;
  background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--c); font-family: var(--mono); font-size: 15px; letter-spacing: 0.06em; }

.du-body { flex: 1; display: grid; grid-template-columns: 1fr 352px; gap: 22px; margin-top: 16px; min-height: 0; }
.du-left { display: flex; flex-direction: column; gap: 11px; }
.du-bullet { display: grid; grid-template-columns: 28px 1fr; gap: 12px; font-size: 22px; line-height: 1.26; color: var(--ink-2); }
.du-bullet b { color: var(--ink); font-weight: 600; }
.du-bullet .ic { display: grid; place-items: center; width: 28px; height: 28px; margin-top: 1px; border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--c) 60%, transparent); color: var(--c); }
.du-bullet .ic svg { width: 16px; height: 16px; stroke-width: 3; }
.du-when { margin-top: auto; padding: 11px 16px 12px; border-radius: 14px; background: rgba(255, 255, 255, 0.045); }
.du-when .k { font-family: var(--mono); font-size: 14px; letter-spacing: 0.17em; color: var(--c); }
.du-when .v { margin-top: 3px; font-size: 21px; line-height: 1.24; color: var(--ink); }

.du-panel { display: flex; flex-direction: column; padding: 14px 16px; border-radius: 16px; border: 1px solid var(--line); background: #090b10; }
.du-panel .k { font-family: var(--mono); font-size: 14px; letter-spacing: 0.17em; color: var(--ink-3); }
.du-panel .items { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 8px; margin-top: 8px; }
.du-doc { display: flex; align-items: center; gap: 11px; font-size: 20px; color: var(--ink); }
.du-doc i { flex: none; width: 22px; font-family: var(--mono); font-style: normal; font-size: 14px; color: var(--ink-3); }
.du-node { display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 14px; border-radius: 11px;
  border: 1.5px solid color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 8%, transparent);
  font-family: var(--display); font-weight: 600; font-size: 20px; }
.du-node svg { width: 20px; height: 20px; color: var(--c); }
.du-link { width: 2px; height: 10px; margin: -4px 0 -4px 22px; background: var(--c); transform: scaleY(var(--p, 1)); transform-origin: top; }

.du-foot { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.du-mini { display: flex; align-items: center; gap: 16px; padding: 0 22px; }
.du-mini .name { font-family: var(--display); font-weight: 720; font-size: 27px; line-height: 1.1; }
.du-mini .text { margin-top: 3px; font-size: 19.5px; line-height: 1.24; color: var(--ink-2); }
`;

function bold(text, h) {
  return h.esc(text).replace(/\{([^}]*)\}/g, '<b>$1</b>');
}

function panel(p, at, h) {
  let items;
  if (p.type === 'flow') {
    items = p.steps
      .map((step, i) => {
        const link = i ? `<div class="du-link" data-at="${at + i * 420 - 220}" data-dur="220"></div>` : '';
        return `${link}<div class="du-node" ${h.anim('pop', at + i * 420, 380, 'back')}>${h.icon(step.icon || 'arrow')}${h.esc(step.text)}</div>`;
      })
      .join('');
  } else {
    items = p.lines
      .map((line, i) => `<div class="du-doc" ${h.anim('rise', at + i * 260, 380)}><i>${String(i + 1).padStart(2, '0')}</i>${h.esc(line)}</div>`)
      .join('');
  }
  return `<div class="du-panel"><div class="k">${h.esc(p.title)}</div><div class="items">${items}</div></div>`;
}

function render(spec, h) {
  const d = spec.data;
  const step = 3300;
  const cards = d.cards
    .map((card, i) => {
      const at = 300 + i * step;
      // "label: rest" and "$ command" both get a coloured prefix.
      const split = card.code.startsWith('$ ') ? 0 : card.code.indexOf(':');
      const code =
        split >= 0
          ? `<b>${h.esc(card.code.slice(0, split + 1))}</b><span data-at="${at}" data-dur="750" data-ease="linear" data-type="${h.esc(card.code.slice(split + 1))}">${h.esc(card.code.slice(split + 1))}</span>`
          : `<span data-at="${at}" data-dur="750" data-ease="linear" data-type="${h.esc(card.code)}">${h.esc(card.code)}</span>`;
      const bullets = card.bullets
        .map((text, n) => `<div class="du-bullet" ${h.anim('rise', at + 800 + n * 330, 420)}><div class="ic">${h.icon('check')}</div><div>${bold(text, h)}</div></div>`)
        .join('');
      return `<section class="card du-card c-${card.color}" data-spot="${at},${step}">
        <div class="du-head"><div class="num">${i + 1}</div><div class="name">${h.esc(card.name)}</div><div class="tag">${h.esc(card.tag)}</div></div>
        <div class="du-bar"><div class="dots"><i></i><i></i><i></i></div><div class="code">${code}</div><div class="chip" ${h.anim('pop', at + 700, 380, 'back')}>${h.esc(card.codeNote)}</div></div>
        <div class="du-body">
          <div class="du-left">
            ${bullets}
            <div class="du-when" ${h.anim('rise', at + 800 + card.bullets.length * 330, 420)}><div class="k">${h.esc(card.whenLabel || 'USE IT WHEN')}</div><div class="v">${h.esc(card.when)}</div></div>
          </div>
          ${panel(card.panel, at + 1000, h)}
        </div>
      </section>`;
    })
    .join('');

  const footAt = 300 + d.cards.length * step + 200;
  const foot = d.foot
    .map((item, i) => `<section class="card du-mini" ${h.anim('rise', footAt + i * 380, 480)}>
        <div class="num">${d.cards.length + i + 1}</div>
        <div><div class="name">${h.esc(item.name)}</div><div class="text">${h.esc(item.text)}</div></div>
      </section>`)
    .join('');

  return `${cards}<div class="du-foot">${foot}</div>`;
}

module.exports = { css, render, duration: 10800 };
