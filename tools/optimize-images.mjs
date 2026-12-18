/**
 * Genera derivados WebP de las imágenes del catálogo. NO modifica ni borra los originales.
 *   cake-001.png  ->  cake-001.webp (tamaño original), cake-001-480.webp, cake-001-800.webp
 * Uso:  npm i --no-save sharp  &&  node tools/optimize-images.mjs
 * (tools/ está en .vercelignore: no se despliega)
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const jobs = [];
const dir = 'assets/images/catalogo';
for (const f of fs.readdirSync(dir)) if (/\.png$/i.test(f)) jobs.push({ src: path.join(dir, f), widths: [480, 800], q: 82 });
jobs.push({ src: 'images/Armony Logo.png', widths: [240], q: 90, alpha: true });

const report = [];
for (const j of jobs) {
  const base = j.src.replace(/\.png$/i, '');
  const meta = await sharp(j.src).metadata();
  const opts = { quality: j.q, effort: 5, ...(j.alpha ? { alphaQuality: 100 } : {}) };
  await sharp(j.src).webp(opts).toFile(base + '.webp');
  const row = { src: j.src, w: meta.width, orig: fs.statSync(j.src).size, webp: fs.statSync(base + '.webp').size };
  for (const w of j.widths) {
    if (w >= meta.width) continue;
    await sharp(j.src).resize({ width: w }).webp(opts).toFile(`${base}-${w}.webp`);
  }
  report.push(row);
}
fs.writeFileSync(process.argv[2] || 'optimize-report.json', JSON.stringify(report, null, 1));
const o = report.reduce((s, r) => s + r.orig, 0), n = report.reduce((s, r) => s + r.webp, 0);
console.log(`${report.length} imágenes · original ${(o/1e6).toFixed(1)} MB → WebP ${(n/1e6).toFixed(1)} MB (${(100-100*n/o).toFixed(0)}% menos)`);
