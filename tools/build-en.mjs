// Genera en.html y catalogo-en.html a partir de las páginas en español.
// Uso: node tools/build-en.mjs   (volver a ejecutar tras cambiar textos en español)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/i18n-en.js', 'utf8'), ctx);
const { tr, textos } = ctx.AB_I18N;

const W = 'https://www.armonybakery.com/';
const PAGINAS = [
  { es: 'index.html', en: 'en.html', urlEs: W, urlEn: W + 'en.html',
    title: 'Armony Bakery — Café &amp; bakery on Vía Israel, Panama City',
    desc: 'Café with terrace on Vía Israel and artisan bakery: custom birthday cakes, pistachio Basque cheesecake and daily Panamanian breakfast in Panama City.' },
  { es: 'catalogo.html', en: 'catalogo-en.html', urlEs: W + 'catalogo.html', urlEn: W + 'catalogo-en.html',
    title: 'Custom Birthday Cakes in Panama City | Armony Bakery',
    desc: 'Birthday and celebration cakes from our bakery on Vía Israel, Panama City. Handmade, customizable designs: filter by collection, shape and price.' },
  { es: 'desayunos-brunch.html', en: 'breakfast-brunch-en.html', urlEs: W + 'desayunos-brunch.html', urlEn: W + 'breakfast-brunch-en.html',
    title: 'Breakfast &amp; Brunch in Panama City, Daily | Armony Bakery',
    desc: 'Traditional Panamanian breakfast and brunch daily on Vía Israel, near El Tornillo. Terrace, bilingual menu and free first hour of parking.' },
  { es: 'catering-corporativo.html', en: 'corporate-catering-en.html', urlEs: W + 'catering-corporativo.html', urlEn: W + 'corporate-catering-en.html',
    title: 'Corporate &amp; Event Catering in Panama City | Armony Bakery',
    desc: 'Catering for companies and events, especially mini desserts. Request your quote on WhatsApp from Armony Bakery on Vía Israel, Panama City.' },
];
const dec = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, '\u00a0');
const enc = s => s.replace(/&(?![a-z#0-9]+;)/gi, '&amp;');
const IGUALES = /^(Armony Bakery|WhatsApp|Instagram|Facebook|@armonybakery|\+507 6060-2689|ABP-\d+|\d+"|ES|EN|María González|Carlos Ruiz|Sofía Martínez|FAQ|Vintage|Red Velvet)$/;
const faltan = new Set();

function traducir(s) {
  const plano = dec(s).replace(/\s+/g, ' ').trim();
  const out = tr(plano);
  if (out === plano && /[A-Za-zÁÉÍÓÚáéíóúñ]{2}/.test(plano) && !(plano in textos) && !IGUALES.test(plano)) faltan.add(plano);
  if (out === plano) return s;
  return s.match(/^\s*/)[0] + enc(out) + s.match(/\s*$/)[0];
}

for (const p of PAGINAS) {
  let html = fs.readFileSync(p.es, 'utf8').replace(/^\uFEFF/, '');
  const guardado = [];
  html = html.replace(/<!--[\s\S]*?-->|<(script|style|svg)\b[\s\S]*?<\/\1>|<title>[\s\S]*?<\/title>|<meta [^>]*>|<a class="lang-switch[^>]*>[^<]*<\/a>/g,
    m => `\u0000${guardado.push(m) - 1}\u0000`);
  html = html.replace(/>([^<>\u0000]+)</g, (m, t) => `>${traducir(t)}<`);
  html = html.replace(/(\s(?:alt|aria-label|placeholder|title)=")([^"]+)"/g, (m, a, v) => `${a}${traducir(v).replace(/"/g, '&quot;')}"`);

  html = html.replace(/\u0000(\d+)\u0000/g, (m, i) => {
    let t = guardado[i];
    if (t.startsWith('<title>')) return `<title>${p.title}</title>`;
    if (t.startsWith('<meta ')) {
      if (/name="(twitter:)?description"|property="og:description"/.test(t)) return t.replace(/content="[^"]*"/, `content="${p.desc}"`);
      if (/property="og:title"|name="twitter:title"/.test(t)) return t.replace(/content="[^"]*"/, `content="${p.title}"`);
      if (/property="og:url"/.test(t)) return t.replace(/content="[^"]*"/, `content="${p.urlEn}"`);
      if (/og:locale/.test(t)) return t.replace('es_PA', 'en_US');
      return t;
    }
    if (t.startsWith('<a class="lang-switch'))
      return t.replace(/href="[^"]*"/, `href="${p.es}"`).replace(/hreflang="en" lang="en"/, 'hreflang="es" lang="es"')
              .replace(/aria-label="[^"]*"/, 'aria-label="ES · Ver esta página en español"').replace(/>EN<\/a>/, '>ES</a>');
    if (t.includes('application/ld+json')) {
      const json = JSON.parse(t.replace(/^<script[^>]*>|<\/script>$/g, ''));
      const ld = () => `<script type="application/ld+json">${JSON.stringify(json)}</script>`;
      if (json['@type'] === 'BreadcrumbList') {
        json.itemListElement[0].item = W + 'en.html';
        json.itemListElement[1].name = traducir(json.itemListElement[1].name);
        json.itemListElement[1].item = p.urlEn;
        return ld();
      }
      if (json['@type'] === 'Menu') {
        const recorrer = o => { for (const k in o) {
          if ((k === 'name' || k === 'description') && typeof o[k] === 'string') o[k] = dec(traducir(o[k]));
          else if (o[k] && typeof o[k] === 'object') recorrer(o[k]);
        } };
        recorrer(json);
        json.inLanguage = 'en';
        json.url = p.urlEn;
        return ld();
      }
      json.description = 'Café with terrace on Vía Israel and artisan bakery in Panama City: birthday cakes, coffee, Basque cheesecake and daily Panamanian breakfast.';
      json.servesCuisine = ['Bakery', 'Café', 'Breakfast', 'Brunch', 'Panamanian breakfast'];
      json.amenityFeature[0].name = 'Terrace';
      return `<script type="application/ld+json">${JSON.stringify(json)}</script>`;
    }
    return t;
  });

  html = html.replace('<html lang="es">', '<html lang="en">')
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${p.urlEn}">`)
    .replace(/href="privacidad\.html"/g, 'href="privacidad.html#en"')
    .replace(/(<a (?!class="lang-switch)[^>]*?)href="desayunos-brunch\.html"/g, '$1href="breakfast-brunch-en.html"')
    .replace(/(<a (?!class="lang-switch)[^>]*?)href="catering-corporativo\.html"/g, '$1href="corporate-catering-en.html"')
    .replace(/href="https:\/\/wa\.me\/50760602689\?text=Hola%20Armony%21%20Quisiera%20una%20cotizaci%C3%B3n%20de%20catering\.%0AFecha%3A%0AN%C3%BAmero%20de%20personas%3A%0ALo%20que%20tengo%20en%20mente%3A%0ADelivery%20\(zona\)%2C%20si%20lo%20necesito%3A"/g, 'href="https://wa.me/50760602689?text=' + encodeURIComponent('Hi Armony! I would like a catering quote.\nDate:\nNumber of people:\nWhat I have in mind:\nDelivery (area), if I need it:').replace(/!/g, '%21') + '"')
    .replace(/(<a (?!class="lang-switch)[^>]*?)href="index\.html(#[^"]*)?"/g, (m, a, h) => `${a}href="en.html${h || ''}"`)
    .replace(/(<a (?!class="lang-switch)[^>]*?)href="catalogo\.html(\?[^"]*)?"/g, (m, a, q) => `${a}href="catalogo-en.html${q || ''}"`)
    .replace(/href="https:\/\/wa\.me\/50760602689"/g, 'href="https://wa.me/50760602689?text=Hi%20Armony%20Bakery!%20I%20saw%20your%20website."')
    .replace('<script src="js/medicion.js" defer></script>', '<script src="js/i18n-en.js" defer></script>\n<script src="js/medicion.js" defer></script>');
  fs.writeFileSync(p.en, html);
}
if (faltan.size) { console.log('SIN TRADUCIR (' + faltan.size + '):\n' + [...faltan].join('\n')); process.exitCode = 1; }
else console.log('Páginas en inglés generadas, sin textos pendientes.');
