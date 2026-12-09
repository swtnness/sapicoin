const { test } = require('node:test');
const assert = require('node:assert/strict');
const { classify, targetHit, filterRange, shouldStore } = require('../src/logic.js');

/* ---------- classify ---------- */
test('detecta subida', () => assert.equal(classify(3500, 3502, 1), 'up'));
test('detecta bajada', () => assert.equal(classify(3500, 3498, 1), 'down'));
test('ignora cambios menores al umbral', () => assert.equal(classify(3500, 3500.4, 1), 'none'));
test('primera lectura no avisa', () => assert.equal(classify(null, 3500, 1), 'none'));
test('sin cambio no avisa aunque el umbral sea 0', () => assert.equal(classify(3500, 3500, 0), 'none'));
test('umbral exacto cuenta como cambio', () => assert.equal(classify(3500, 3499, 1), 'down'));
test('valores inválidos no avisan', () => assert.equal(classify(3500, NaN, 1), 'none'));

/* ---------- targetHit ---------- */
const up = { dir: 'above', price: 3600 };
const dn = { dir: 'below', price: 3400 };
test('objetivo "sube a": cruza hacia arriba', () => assert.equal(targetHit(3590, 3601, up), true));
test('objetivo "sube a": llegar exacto cuenta', () => assert.equal(targetHit(3590, 3600, up), true));
test('objetivo "sube a": ya estaba arriba, no avisa', () => assert.equal(targetHit(3610, 3620, up), false));
test('objetivo "sube a": todavía no llega', () => assert.equal(targetHit(3590, 3599, up), false));
test('objetivo "sube a": bajar no dispara', () => assert.equal(targetHit(3610, 3590, up), false));
test('objetivo "baja a": cruza hacia abajo', () => assert.equal(targetHit(3410, 3399, dn), true));
test('objetivo "baja a": llegar exacto cuenta', () => assert.equal(targetHit(3410, 3400, dn), true));
test('objetivo "baja a": ya estaba abajo, no avisa', () => assert.equal(targetHit(3390, 3380, dn), false));
test('objetivo: sin lectura previa no avisa', () => assert.equal(targetHit(null, 3700, up), false));
test('objetivo: dirección desconocida no avisa', () => assert.equal(targetHit(3500, 3700, { dir: 'x', price: 3600 }), false));
test('objetivo: precio inválido no avisa', () => assert.equal(targetHit(3500, 3700, { dir: 'above', price: NaN }), false));

/* ---------- filterRange ---------- */
test('filterRange deja solo lo reciente', () => {
  const now = 10_000_000;
  const s = [{ t: now - 7_200_000, p: 1 }, { t: now - 1_000, p: 2 }, { t: now, p: 3 }];
  assert.deepEqual(filterRange(s, now, 3_600_000).map((r) => r.p), [2, 3]);
});

/* ---------- shouldStore ---------- */
test('guarda la primera lectura', () => assert.equal(shouldStore(undefined, 1000, 3500, 300000), true));
test('guarda si cambió el precio', () => assert.equal(shouldStore({ t: 1000, p: 3500 }, 2000, 3501, 300000), true));
test('no guarda repetida reciente', () => assert.equal(shouldStore({ t: 1000, p: 3500 }, 2000, 3500, 300000), false));
test('guarda repetida si pasó el tiempo mínimo', () => assert.equal(shouldStore({ t: 0, p: 3500 }, 300000, 3500, 300000), true));
