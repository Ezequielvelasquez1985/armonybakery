// Uso: node tools/test-seo.cjs   (metadatos, canonical, hreflang, JSON-LD, sitemap y enlaces internos)
const assert = require('node:assert');
const fs = require('node:fs');

const W = 'https://www.armonybakery.com/';
const PARES = [['index.html', 'en.html'], ['catalogo.html', 'catalogo-en.html'], ['desayunos-brunch.html', 'breakfast-brunch-en.html'], ['catering-corporativo.html', 'corporate-catering-en.html']];
const url = f => W + (f === 'index.html' ? '' : f);
const leer = f => fs.readFileSync(f, 'utf8');
const sitemap = leer('sitemap.xml');
const titulos = new Set(), descripciones = new Set();
const lugares = new Set();

for (const par of PARES) {
  const [es, en] = par;
  for (const f of par) {
    const h = leer(f);
    const uno = re => { const m = [...h.matchAll(re)]; assert.strictEqual(m.length, 1, f + ': ' + re); return m[0][1]; };
    assert.strictEqual(uno(/<html lang="([^"]+)">/g), f === es ? 'es' : 'en', f);
    const titulo = uno(/<title>([^<]+)<\/title>/g);
    const desc = uno(/<meta name="description" content="([^"]+)">/g);
    assert.ok(!titulos.has(titulo) && !descripciones.has(desc), f + ': título o descripción repetidos');
    titulos.add(titulo); descripciones.add(desc);
    assert.strictEqual(uno(/<link rel="canonical" href="([^"]+)">/g), url(f), f + ': canonical');
    assert.strictEqual(uno(/hreflang="es-PA" href="([^"]+)"/g), url(es), f + ': hreflang es');
    assert.strictEqual(uno(/<link rel="alternate" hreflang="en" href="([^"]+)">/g), url(en), f + ': hreflang en');
    assert.strictEqual(uno(/hreflang="x-default" href="([^"]+)"/g), url(es), f + ': x-default');
    assert.strictEqual(uno(/<meta property="og:url" content="([^"]+)">/g), url(f), f + ': og:url');
    assert.strictEqual([...h.matchAll(/<h1[\s>]/g)].length, 1, f + ': un solo h1');
    assert.ok(sitemap.includes(`<loc>${url(f)}</loc>`), f + ': sitemap');
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const j = JSON.parse(m[1]);
      assert.strictEqual(j['@context'], 'https://schema.org', f);
      assert.ok(j['@type'], f);
    }
    // Enlaces internos y archivos locales: deben existir (incluida el ancla).
    for (const m of h.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
      const v = m[1];
      if (/^(https?:|data:|mailto:|tel:)/.test(v)) continue;
      const [ruta, ancla] = v.split('#');
      const archivo = decodeURIComponent(ruta.split('?')[0]) || f;
      assert.ok(fs.existsSync(archivo), f + ': no existe ' + v);
      if (ancla && !(archivo === 'privacidad.html' && ancla === 'en')) assert.ok(leer(archivo).includes(`id="${ancla}"`), f + ': ancla ' + v);
    }
    for (const m of h.matchAll(/destination_place_id=([\w-]+)/g)) lugares.add(m[1]);
  }
}
assert.strictEqual(lugares.size, 1, 'un único place_id de Google Maps: ' + [...lugares]);

// Encabezados pedidos y desayunos y brunch todos los días: sin límites de fin de semana.
assert.match(leer('desayunos-brunch.html'), /<h1[^>]*>Desayunos &amp; Brunch todos los días<\/h1>/);
assert.match(leer('breakfast-brunch-en.html'), /<h1[^>]*>Breakfast &amp; Brunch in Panama City, Every Day<\/h1>/);
assert.match(leer('desayunos-brunch.html'), /Desayunos tradicionales panameños[\s\S]*Cazuelita Panameña[\s\S]*El Chiricano[\s\S]*Más de nuestra carta/);
for (const f of PARES.flat()) assert.doesNotMatch(leer(f), /fin de semana|weekend|sábados? y domingo|saturdays? (and|&|&amp;) sunday/i, f);

// La página nueva conserva el horario regular y carga el aviso temporal y la medición.
for (const f of ['desayunos-brunch.html', 'breakfast-brunch-en.html']) {
  const h = leer(f);
  assert.match(h, /7:00 a\. ?m\. – 8:00 p\. ?m\./, f);
  assert.ok(h.includes('js/horarios-especiales.js') && h.includes('js/medicion.js') && h.includes('data-i18n="visit.sunday"'), f);
}
// Catering: botón de cotización por idioma, 16 precios, condiciones y enlace desde portadas y catálogos.
for (const [f, saludo, destino] of [['catering-corporativo.html', 'Hola', 'catering-corporativo.html'], ['corporate-catering-en.html', 'Hi', 'corporate-catering-en.html']]) {
  const h = leer(f);
  const textos = [...h.matchAll(/href="https:\/\/wa\.me\/50760602689\?text=([^"]*catering[^"]*)"/g)].map(m => decodeURIComponent(m[1]));
  assert.ok(textos.length === 2 && textos.every(t => t.startsWith(saludo)), f + ': botón de cotización');
  const cuerpo = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
  assert.strictEqual([...cuerpo.matchAll(/<strong>\$\d+\.\d\d<\/strong>/g)].length, 16, f + ': 16 mini postres con precio');
  assert.ok(['US$75', '50%'].every(t => cuerpo.includes(t)), f + ': condiciones');
  assert.match(cuerpo, f.endsWith('-en.html') ? /do not offer table setup/ : /No ofrecemos montaje de mesas/, f);
  const fotos = [...cuerpo.matchAll(/<img src="(assets\/images\/catering\/[^"]+)"[^>]*? alt="([^"]{30,})"/g)];
  assert.ok(fotos.length === 5 && fotos.every(m => fs.existsSync(m[1])) && !/Foto pendiente|Photo pending/.test(cuerpo), f + ': 5 fotos con texto alternativo y sin huecos');
  for (const o of destino.endsWith('-en.html') ? ['en.html', 'catalogo-en.html'] : ['index.html', 'catalogo.html']) assert.ok(leer(o).includes(`href="${destino}"`), o + ': enlace a catering');
}
console.log('OK SEO');
