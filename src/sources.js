/**
 * Fuentes de precio USD/COP. Cada una recibe los ajustes y devuelve Promise<number>.
 * Para agregar una nueva: añade una función aquí, una <option> en index.html
 * y una nota en SOURCE_NOTES de app.js.
 */
window.DolarSources = (function () {
  var simPrice = 3500;

  return {
    // Casi tiempo real. Requiere clave gratis de https://twelvedata.com
    twelve: function (opts) {
      var key = (opts.apikey || '').trim();
      if (!key) return Promise.reject(new Error('Falta la clave de Twelve Data'));
      return fetch('https://api.twelvedata.com/price?symbol=USD/COP&apikey=' + encodeURIComponent(key))
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.status === 'error' || j.price == null) {
            throw new Error(j.message || 'Respuesta inválida de Twelve Data');
          }
          return Number(j.price);
        });
    },

    // TRM oficial (datos abiertos del gobierno). Una vez al día, sin clave.
    trm: function () {
      var url = 'https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1';
      return fetch(url)
        .then(function (r) {
          if (!r.ok) throw new Error('datos.gov.co respondió ' + r.status);
          return r.json();
        })
        .then(function (j) {
          if (!j.length) throw new Error('datos.gov.co no devolvió datos');
          return Number(j[0].valor);
        });
    },

    // Frankfurter. Una vez al día, sin clave.
    frankfurter: function () {
      return fetch('https://api.frankfurter.dev/v2/rate/USD/COP')
        .then(function (r) {
          if (!r.ok) throw new Error('Frankfurter respondió ' + r.status);
          return r.json();
        })
        .then(function (j) { return Number(j.rate); });
    },

    // Precio inventado que se mueve al azar: sirve para probar sonidos y sapito.
    sim: function () {
      simPrice += (Math.random() - 0.5) * 8;
      return Promise.resolve(simPrice);
    }
  };
})();
