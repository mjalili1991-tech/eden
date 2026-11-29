// Renders the on-screen text cards (transparent 1080x1920) and the post-3 carousel (1080x1350).
// Usage: node _build/render.js        (from the project folder or anywhere)
// Studio name, accent colour and every line of copy live in _build/content.json.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf8'));
const FONTS = 'file://' + path.join(__dirname, 'fonts');
const A = C.accent;
const IVORY = '#EDE7E0';
const BLACK = '#0A0A0B';

const fontFaces = `
@font-face{font-family:Vaz;font-weight:100;src:url('${FONTS}/Vazirmatn-Thin.ttf')}
@font-face{font-family:Vaz;font-weight:200;src:url('${FONTS}/Vazirmatn-ExtraLight.ttf')}
@font-face{font-family:Vaz;font-weight:300;src:url('${FONTS}/Vazirmatn-Light.ttf')}
@font-face{font-family:Vaz;font-weight:400;src:url('${FONTS}/Vazirmatn-Regular.ttf')}
@font-face{font-family:Cor;font-weight:300 700;src:url('${FONTS}/CormorantGaramond.ttf')}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:transparent}
body{font-family:Vaz;color:${IVORY};-webkit-font-smoothing:antialiased}
`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Persian digits for counters
const fa = n => String(n).padStart(2, '0').replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
// Soft shadow keeps thin type legible over bright fog / white plates, invisible over black.
const SHADOW = 'text-shadow:0 0 40px rgba(0,0,0,.62),0 0 14px rgba(0,0,0,.42),0 1px 4px rgba(0,0,0,.5)';

function cardHTML(card, onBlack) {
  const bg = onBlack ? `background:${BLACK}` : 'background:transparent';
  let inner = '';
  if (card.type === 'end') {
    inner = `
      <div style="font-weight:200;font-size:132px;letter-spacing:.06em;line-height:1">${esc(C.studio)}</div>
      <div style="width:72px;height:1.5px;background:${A};margin:56px auto 44px"></div>
      <div style="font-weight:300;font-size:38px;opacity:.86">${esc(card.cta)}</div>`;
  } else if (card.type === 'poster') {
    inner = `
      <div style="font-family:Cor;font-weight:300;font-size:112px;letter-spacing:.06em;line-height:1">${esc(card.title)}</div>
      <div style="width:56px;height:1.5px;background:${A};margin:40px auto 30px"></div>
      <div style="font-weight:300;font-size:30px;letter-spacing:.02em;opacity:.82">${esc(card.sub)}</div>`;
  } else if (card.type === 'tag') {
    inner = `<div style="font-weight:300;font-size:26px;opacity:.75">${esc(card.sub)}</div>`;
  } else {
    inner = card.lines.map(l => `<div>${esc(l)}</div>`).join('') +
      `<div style="width:56px;height:1.5px;background:${A};margin:44px auto 0"></div>`;
  }
  // vertical placement: centre of text block
  const top = card.type === 'poster' ? 470 : card.type === 'tag' ? 1380 : card.type === 'end' ? 960 : 1010;
  return `<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><style>${fontFaces}
  body{width:1080px;height:1920px;${bg};position:relative;overflow:hidden}
  .b{position:absolute;left:90px;right:90px;top:${top}px;transform:translateY(-50%);text-align:center;
     font-weight:200;font-size:60px;line-height:1.75;${SHADOW}}
  </style></head><body><div class="b">${inner}</div></body></html>`;
}

const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter><rect width="300" height="300" filter="url(#n)"/></svg>')}")`;

function imgFor(name) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    const p = path.join(ROOT, 'post-3', 'assets', `${name}.${ext}`);
    if (fs.existsSync(p)) return 'file://' + p;
  }
  return null;
}

function slideHTML(s) {
  const head = (s.head || []).map(l => `<div>${esc(l)}</div>`).join('');
  const body = (s.body || []).map(l => `<div>${esc(l)}</div>`).join('');
  let main;
  if (s.cover) {
    main = `<div class="blk" style="bottom:250px">
      <div class="rule"></div><div class="h" style="font-size:88px">${head}</div></div>
      <div class="swipe">←</div>`;
  } else if (s.pair) {
    const frame = (name, label, lineColor) => {
      const img = imgFor(name);
      const fill = img ? `background:url('${img}') center/cover` : '';
      const ph = img ? '' : `<div class="ph"><div>تصویر ${esc(label)}</div><div>جای تصویر شما</div><div class="phs">${name}.jpg · ۴:۵</div></div>`;
      return `<div class="fw"><div class="fr" style="border-color:${lineColor};${fill}">${ph}</div>
        <div class="lab">${esc(label)}</div></div>`;
    };
    main = `<div class="blk" style="top:190px">
        <div class="h" style="font-size:62px">${head}</div>
        <div class="h" style="font-size:62px;margin-top:6px">${(s.head2||[]).map(l=>`<div>${esc(l)}</div>`).join('')}</div>
        <div class="rule" style="margin:34px 0 0 auto"></div></div>
      <div class="pair">${frame('cheap', s.labels[0], '#8A847E')}${frame('expensive', s.labels[1], '#9B2233')}</div>`;
  } else if (s.cta) {
    main = `<div class="blk" style="bottom:300px"><div class="rule"></div>
      <div class="h">${head}</div>
      <div class="sm">${esc(s.small)}</div></div>`;
  } else {
    main = `<div class="blk" style="bottom:230px"><div class="rule"></div>
      <div class="h">${head}</div><div class="bd">${body}</div></div>`;
  }
  return `<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><style>${fontFaces}
  body{width:1080px;height:1350px;background:${BLACK};position:relative;overflow:hidden}
  .fog{position:absolute;inset:0;background:
     radial-gradient(ellipse 70% 45% at 78% 18%, rgba(154,163,168,.13), transparent 70%),
     radial-gradient(ellipse 90% 40% at 20% 100%, rgba(107,15,26,.20), transparent 70%)}
  .grain{position:absolute;inset:0;background:${GRAIN};opacity:.06;mix-blend-mode:screen}
  .top{position:absolute;top:84px;left:96px;right:96px;display:flex;justify-content:space-between;
       font-weight:300;font-size:27px;color:#A39D97;letter-spacing:.04em}
  .top .st{font-weight:200;font-size:30px;color:${IVORY};letter-spacing:.08em}
  .blk{position:absolute;right:96px;left:96px;text-align:right}
  .rule{width:96px;height:2px;background:${A};margin:0 0 44px auto}
  .h{font-weight:300;font-size:74px;line-height:1.45;color:${IVORY}}
  .bd{font-weight:300;font-size:38px;line-height:1.8;color:#A9A29C;margin-top:34px}
  .sm{font-weight:300;font-size:34px;color:#A9A29C;margin-top:48px}
  .swipe{position:absolute;left:96px;bottom:110px;font-size:38px;color:#8C8681;font-weight:200}
  .pair{position:absolute;left:96px;right:96px;top:560px;display:flex;gap:48px;direction:rtl}
  .fw{flex:1}
  .fr{width:100%;aspect-ratio:4/5;border:2px dashed;position:relative;background-color:#111113}
  .ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
      font-weight:300;font-size:30px;color:#A39D97;gap:12px}
  .phs{font-size:20px;direction:ltr;color:#6E6964}
  .lab{margin-top:26px;text-align:center;font-weight:300;font-size:34px;color:${IVORY}}
  </style></head><body><div class="fog"></div><div class="grain"></div>
  <div class="top"><span class="st">${esc(C.studio)}</span><span>${fa(s.n)} / ${fa(7)}</span></div>
  ${main}</body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const shot = async (html, out, w, h, transparent) => {
    await page.setViewportSize({ width: w, height: h });
    const tmp = path.join(__dirname, '.page.html');
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    const ok = await page.evaluate(async () => {
      for (const w of [100, 200, 300, 400]) await document.fonts.load(`${w} 40px Vaz`, 'ابپ');
      await document.fonts.load('300 40px Cor', 'Ab');
      await document.fonts.ready;
      return [100, 200, 300, 400].every(w => document.fonts.check(`${w} 40px Vaz`, 'ابپ'));
    });
    if (!ok) throw new Error('Vazirmatn did not load for ' + out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.screenshot({ path: out, omitBackground: transparent });
    console.log('wrote', path.relative(ROOT, out));
  };
  for (const [post, cards] of Object.entries(C.cards)) {
    for (const card of cards) {
      await shot(cardHTML(card, false), path.join(ROOT, post, 'text', `${card.file}.png`), 1080, 1920, true);
      // preview over black, for checking only
      await shot(cardHTML(card, true), path.join(ROOT, '_build', 'preview', post, `${card.file}.png`), 1080, 1920, false);
    }
  }
  for (const s of C.slides) {
    await shot(slideHTML(s), path.join(ROOT, 'post-3', 'slides', `${String(s.n).padStart(2, '0')}.png`), 1080, 1350, false);
  }
  await browser.close();
})();
