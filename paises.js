/* Words that change with the visitor's country. Texts use marks such as {tienda}; this file replaces them.
   To add or correct a country, edit only PAISES. The product's name is {producto}: change it for one country there if ever needed.
   Country: ?pais=XX in the address (kept for the visit), else what Cloudflare reports (/cdn-cgi/trace, only the country is read), else Colombia.
   Everything is static. The vocabulary of countries other than Colombia has not been checked with a local person. */
(function () {
  var TIENDA = { tienda: 'tienda', Tienda: 'Tienda', tiendas: 'tiendas', unaTienda: 'una tienda', laTienda: 'la tienda', deLaTienda: 'de la tienda' };
  var ALMACEN = { tienda: 'almacén', Tienda: 'Almacén', tiendas: 'almacenes', unaTienda: 'un almacén', laTienda: 'el almacén', deLaTienda: 'del almacén' };
  function pais(detal, palabras, precio) {
    var p = { producto: 'Automations Retail', detal: detal, precio: precio || 'US$ 40' };
    var w = palabras || TIENDA; for (var k in w) p[k] = w[k]; return p;
  }
  var PAISES = {
    CO: pais('al detal', ALMACEN, '$ 163.000'),
    MX: pais('al menudeo'),
    VE: pais('al detal'), PR: pais('al detal'),
    DO: pais('al detalle'), PA: pais('al detalle'), CR: pais('al detalle'), GT: pais('al detalle'), HN: pais('al detalle'), SV: pais('al detalle'), NI: pais('al detalle'),
    AR: pais('minorista'), UY: pais('minorista'), PY: pais('minorista'), CL: pais('minorista'), PE: pais('minorista'), EC: pais('minorista'), BO: pais('minorista'), CU: pais('minorista'),
    BR: pais('minorista') /* the site has no Portuguese yet */
  };
  var DEFECTO = 'CO';

  var actual = DEFECTO;
  function fill(text) { return String(text).replace(/\{(\w+)\}/g, function (mark, k) { return k in PAISES[actual] ? PAISES[actual][k] : mark; }); }
  function apply() {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
    document.querySelectorAll('[data-es]').forEach(function (e) { var t = e.getAttribute('data-' + lang); if (t.indexOf('{') >= 0) e.textContent = fill(t); });
    document.querySelectorAll('a[data-wa]').forEach(function (a) { a.href = 'https://wa.me/573233864086?text=' + encodeURIComponent(fill(a.getAttribute('data-wa'))); });
  }
  function use(code) {
    code = String(code || '').toUpperCase();
    if (!Object.prototype.hasOwnProperty.call(PAISES, code)) return false;
    if (code !== actual) { actual = code; apply(); document.dispatchEvent(new Event('al:lang')); }
    return true;
  }
  window.AL = { fill: fill, apply: apply, pais: function () { return actual; } };

  var asked = new URLSearchParams(location.search).get('pais'), kept = null;
  try { if (asked) sessionStorage.setItem('al_pais', asked); kept = sessionStorage.getItem('al_pais'); } catch (e) {}
  apply();
  var forced = asked || kept;
  if (forced) use(forced);
  else if (window.fetch) fetch('/cdn-cgi/trace').then(function (r) { return r.ok ? r.text() : ''; })
    .then(function (t) { var m = /^loc=(\w\w)$/m.exec(t); if (m) use(m[1]); }).catch(function () {});
})();
