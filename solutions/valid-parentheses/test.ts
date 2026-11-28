import assert from 'node:assert/strict';
import { isValid } from './solution.ts';

assert.equal(isValid('()'), true);
assert.equal(isValid('()[]{}'), true);
assert.equal(isValid('(]'), false);
assert.equal(isValid('([)]'), false); // right characters, wrong nesting
assert.equal(isValid('{[]}'), true);
assert.equal(isValid('('), false); // unclosed opener left over
assert.equal(isValid(']'), false); // closer with an empty stack
assert.equal(isValid(''), true);
assert.equal(isValid('(('), false);
assert.equal(isValid('(()'), false);
console.log('ok');
