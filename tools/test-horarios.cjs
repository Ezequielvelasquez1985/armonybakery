// Uso: node tools/test-horarios.cjs
const assert = require('node:assert');
const fs = require('node:fs');
const { lineas } = require('../js/horarios-especiales.js');
const t = s => Date.parse(s);

// Antes y durante el 31: se anuncian las dos fechas.
assert.strictEqual(lineas(t('2026-12-27T12:00:00-05:00'), 'es').length, 2);
assert.strictEqual(lineas(t('2026-12-31T23:59:59-05:00'), 'en').length, 2);
// El 1 de enero: solo "cerrado".
assert.deepStrictEqual(lineas(t('2027-01-01T00:00:00-05:00'), 'es'), ['1 ene: cerrado']);
assert.deepStrictEqual(lineas(t('2027-01-01T23:59:59-05:00'), 'en'), ['Jan 1: closed']);
// Desde el 2 de enero el aviso desaparece.
assert.deepStrictEqual(lineas(t('2027-01-02T00:00:00-05:00'), 'es'), []);

// Las cuatro páginas cargan el aviso y conservan el horario regular.
for (const p of ['index.html', 'en.html', 'catalogo.html', 'catalogo-en.html']) {
  const h = fs.readFileSync(p, 'utf8');
  assert.strictEqual(h.split('js/horarios-especiales.js').length, 2, p + ': script');
  assert.match(h, /7:00 a\. ?m\. – 8:00 p\. ?m\./, p + ': horario regular');
}
// Datos estructurados: horario regular intacto y dos fechas especiales.
for (const p of ['index.html', 'en.html']) {
  const h = fs.readFileSync(p, 'utf8');
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1])).find(j => j.openingHoursSpecification);
  assert.deepStrictEqual(ld.openingHoursSpecification.map(o => o.closes), ['20:00', '15:00'], p);
  assert.deepStrictEqual(ld.specialOpeningHoursSpecification.map(o => [o.validFrom, o.opens, o.closes]),
    [['2026-12-31', '07:00', '17:00'], ['2027-01-01', '00:00', '00:00']], p);
}
console.log('OK horarios especiales');
