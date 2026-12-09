const { test } = require('node:test');
const assert = require('node:assert/strict');
const I18n = require('../src/i18n.js');

const D = I18n._dict;
const langs = Object.keys(D);
const vars = (s) => (s.match(/\{(\w+)\}/g) || []).sort().join(',');

test('hay al menos es, en, pt y fr', () => {
  for (const l of ['es', 'en', 'pt', 'fr']) assert.ok(D[l], `falta ${l}`);
});

test('todos los idiomas tienen exactamente las mismas llaves que español', () => {
  const base = Object.keys(D.es).sort();
  for (const l of langs) {
    assert.deepEqual(Object.keys(D[l]).sort(), base, `llaves distintas en ${l}`);
  }
});

test('ningún texto está vacío', () => {
  for (const l of langs) for (const [k, v] of Object.entries(D[l])) {
    assert.ok(v.trim().length > 0, `${l}.${k} vacío`);
  }
});

test('las variables {x} son las mismas en todos los idiomas', () => {
  for (const k of Object.keys(D.es)) {
    for (const l of langs) {
      assert.equal(vars(D[l][k]), vars(D.es[k]), `variables distintas en ${l}.${k}`);
    }
  }
});

test('t() reemplaza variables', () => {
  I18n.set('es');
  assert.equal(I18n.t('upd.at', { time: '10:00' }), 'Actualizado 10:00');
});

test('t() cambia con el idioma', () => {
  I18n.set('en');
  assert.equal(I18n.t('btn.start'), 'Start');
  I18n.set('pt');
  assert.equal(I18n.t('btn.stop'), 'Parar');
  I18n.set('fr');
  assert.equal(I18n.t('btn.start'), 'Démarrer');
});

test('t() con llave inexistente devuelve la llave', () => {
  assert.equal(I18n.t('no.existe'), 'no.existe');
});

test('un idioma desconocido cae al idioma por defecto', () => {
  assert.ok(langs.includes(I18n.set('xx')));
});

test('list() trae nombre nativo de cada idioma', () => {
  const names = I18n.list().map((o) => o.name);
  assert.deepEqual(names, ['Español', 'English', 'Português', 'Français']);
});
