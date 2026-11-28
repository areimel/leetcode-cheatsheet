import assert from 'node:assert/strict';
import { minWindow } from './solution.ts';

assert.equal(minWindow('ADOBECODEBANC', 'ABC'), 'BANC');
assert.equal(minWindow('a', 'a'), 'a');
assert.equal(minWindow('a', 'aa'), ''); // not enough copies
assert.equal(minWindow('a', 'b'), ''); // char absent
assert.equal(minWindow('aa', 'aa'), 'aa'); // duplicates in t
assert.equal(minWindow('ab', 'b'), 'b');
assert.equal(minWindow('aabdec', 'abc'), 'abdec'); // leading surplus 'a'
assert.equal(minWindow('bba', 'ab'), 'ba');
assert.equal(minWindow('abcabdebac', 'cda'), 'cabd');
console.log('ok');
