/**
 * Persistencia en localStorage (todo queda en tu navegador, nada se envía a ningún servidor propio).
 */
window.DolarStore = (function () {
  var K = { settings: 'da.settings', history: 'da.history', targets: 'da.targets', log: 'da.log' };
  var DEFAULTS = {
    source: 'twelve', apikey: '', interval: 60, threshold: 1,
    notifications: true, sound: true, wake: false,
    lang: '' // vacío = usar el idioma del navegador
  };
  var DAY = 86400000;

  function read(k, d) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return v == null ? d : v;
    } catch (e) { return d; }
  }
  function write(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  return {
    settings: function () {
      var s = read(K.settings, {});
      var out = {};
      Object.keys(DEFAULTS).forEach(function (k) { out[k] = s[k] != null ? s[k] : DEFAULTS[k]; });
      return out;
    },
    saveSettings: function (s) { write(K.settings, s); },

    history: function () { return read(K.history, []); },
    addReading: function (t, p) {
      var h = read(K.history, []);
      if (!window.DolarLogic.shouldStore(h[h.length - 1], t, p, 5 * 60 * 1000)) return h;
      h.push({ t: t, p: p });
      while (h.length && h[0].t < t - 8 * DAY) h.shift();
      if (h.length > 3000) h.splice(0, h.length - 3000);
      write(K.history, h);
      return h;
    },
    clearHistory: function () { write(K.history, []); write(K.log, []); },

    targets: function () { return read(K.targets, []); },
    saveTargets: function (t) { write(K.targets, t); },

    log: function () { return read(K.log, []); },
    addLog: function (entry) {
      var l = read(K.log, []);
      l.unshift(entry);
      if (l.length > 30) l.length = 30;
      write(K.log, l);
      return l;
    }
  };
})();
