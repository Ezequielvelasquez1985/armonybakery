/* Aviso temporal de horarios de fin de año. No cambia el horario regular:
   solo agrega una nota y desaparece sola el 2 de enero (hora de Panamá). */
(function () {
  'use strict';

  // Panamá es UTC-5 todo el año.
  var FIN_31 = Date.parse('2027-01-01T00:00:00-05:00');
  var FIN_AVISO = Date.parse('2027-01-02T00:00:00-05:00');

  var TEXTOS = {
    es: { ambos: ['31 dic: 7:00 a. m. – 5:00 p. m.', '1 ene: cerrado'], uno: ['1 ene: cerrado'] },
    en: { ambos: ['Dec 31: 7:00 a.m. – 5:00 p.m.', 'Jan 1: closed'], uno: ['Jan 1: closed'] }
  };

  function lineas(ahora, idioma) {
    if (ahora >= FIN_AVISO) return [];
    var t = TEXTOS[idioma === 'en' ? 'en' : 'es'];
    return (ahora < FIN_31 ? t.ambos : t.uno).slice();
  }

  function nota(doc, etiqueta, texto) {
    var el = doc.createElement(etiqueta);
    el.className = 'horario-especial';
    el.style.fontWeight = '600';
    el.style.display = 'block';
    el.textContent = texto.join(' · ');
    return el;
  }

  function pintar(doc, ahora) {
    var texto = lineas(ahora, doc.documentElement.lang.slice(0, 2));
    if (!texto.length) return;
    var domingo = doc.querySelector('.visita-datos [data-i18n="visit.sunday"]');
    if (domingo) domingo.closest('div').appendChild(nota(doc, 'dd', texto));
    var pie = doc.querySelector('.footer-visita [data-lucide="clock"], .footer-visita .lucide-clock');
    if (pie) pie.parentNode.querySelector('span').appendChild(nota(doc, 'span', texto));
  }

  if (typeof module !== 'undefined') module.exports = { lineas: lineas };
  if (typeof document !== 'undefined') pintar(document, Date.now());
})();
