// Test mínimo sin dependencias externas: valida el renderizado puro.
// Corre en CI antes de disparar el deploy — si falla, no se despliega.
const assert = require('node:assert');
const { render } = require('./render');

const html = render({ count: 42, host: 'test-host', now: '2026-07-26T00:00:00Z' });

assert.ok(html.includes('42'), 'debe mostrar el contador');
assert.ok(html.includes('test-host'), 'debe mostrar el hostname');
assert.ok(html.startsWith('<!doctype html>'), 'debe ser un documento HTML');

console.log('OK: render pasa los tests');
