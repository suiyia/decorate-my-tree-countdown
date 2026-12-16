const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of [
    '2026-12-16, 2026-12-25',
    '2026-12-28, 2027-01-01',
    '2028-02-28, 2028-03-01',
  ]) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of [
    '',
    null,
    '   ',
    '1'.repeat(501),
    '2026-12-25, 2026-12-01',
  ])
    assert.throws(() => run(sample));
});
test('Holiday countdown boundaries', () => {
  assert.equal(run('2028-02-28,2028-03-01').value, '2 nights');
  assert.equal(run('2026-12-25,2026-12-25').rows.length, 1);
});
