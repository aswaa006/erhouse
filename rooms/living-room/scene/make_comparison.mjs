import fs from 'node:fs';
import { chromium } from 'playwright-core';

const rows = [1, 2, 3, 4].map((i) => ({
  label: `VIEW_0${i}`,
  ref: fs.readFileSync(`references/view_0${i}.jpg`).toString('base64'),
  ren: fs.readFileSync(`final-renders/VIEW_0${i}-view.png`).toString('base64'),
}));

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 1480 } });
const html = `<html><body style="margin:0;background:#18181b;color:#fff;font-family:sans-serif;">
  ${rows.map((r) => `
    <div style="display:flex;gap:4px;margin-bottom:4px;">
      <div style="width:638px;text-align:center;">
        <div style="padding:4px;background:#27272a;font-size:13px;">${r.label} — Reference</div>
        <img src="data:image/jpeg;base64,${r.ref}" width="638" height="340" style="object-fit:cover;"/>
      </div>
      <div style="width:638px;text-align:center;">
        <div style="padding:4px;background:#27272a;font-size:13px;">${r.label} — Three.js Render</div>
        <img src="data:image/png;base64,${r.ren}" width="638" height="340" style="object-fit:cover;"/>
      </div>
    </div>
  `).join('')}
</body></html>`;
await page.setContent(html);
await page.screenshot({ path: 'final-renders/comparison-sheet.png' });
await browser.close();
console.log('Saved final-renders/comparison-sheet.png');
