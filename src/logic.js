/**
 * Lógica pura (sin DOM). Se usa en el navegador (window.DolarLogic) y en las pruebas (Node).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DolarLogic = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  function bad(n) {
    return n == null || typeof n !== 'number' || isNaN(n);
  }

  /**
   * ¿Subió o bajó lo suficiente respecto al precio de referencia?
   * @returns {'up'|'down'|'none'}
   */
  function classify(prev, next, threshold) {
    if (bad(prev) || bad(next)) return 'none';
    var d = next - prev;
    if (d === 0 || Math.abs(d) < threshold) return 'none';
    return d > 0 ? 'up' : 'down';
  }

  /**
   * ¿El precio cruzó el objetivo entre la lectura anterior y la nueva?
   * t = { dir: 'above' | 'below', price: number }
   * 'above' avisa al llegar o pasar de t.price hacia arriba; 'below' hacia abajo.
   */
  function targetHit(prev, next, t) {
    if (bad(prev) || bad(next) || !t || bad(t.price)) return false;
    if (t.dir === 'above') return prev < t.price && next >= t.price;
    if (t.dir === 'below') return prev > t.price && next <= t.price;
    return false;
  }

  /** Lecturas {t, p} dentro de los últimos `ms` milisegundos. */
  function filterRange(series, now, ms) {
    return series.filter(function (r) { return r.t >= now - ms; });
  }

  /** Evita llenar el historial con lecturas repetidas. */
  function shouldStore(lastStored, t, p, minGapMs) {
    if (!lastStored) return true;
    return p !== lastStored.p || t - lastStored.t >= minGapMs;
  }

  return {
    classify: classify,
    targetHit: targetHit,
    filterRange: filterRange,
    shouldStore: shouldStore
  };
});
