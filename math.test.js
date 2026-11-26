const test = require('node:test');
const assert = require('node:assert/strict');
const { multiply } = require('./math.js');
test('multiply 3 * 4 === 12', () => { assert.equal(multiply(3, 4), 12); });
