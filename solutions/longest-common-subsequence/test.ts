import assert from 'node:assert/strict';
import { longestCommonSubsequence as lcs } from './solution.ts';

assert.equal(lcs('abcde', 'ace'), 3);
assert.equal(lcs('abc', 'abc'), 3); // identical
assert.equal(lcs('abc', 'def'), 0); // nothing in common
assert.equal(lcs('a', 'a'), 1); // single characters
assert.equal(lcs('a', 'b'), 0);
assert.equal(lcs('bl', 'yby'), 1);
assert.equal(lcs('', 'abc'), 0); // empty string
assert.equal(lcs('abcba', 'abcbcba'), 5);
assert.equal(lcs('aaaa', 'aa'), 2); // repeated characters
assert.equal(lcs('ezupkr', 'ubmrapg'), 2); // order matters: u..r
console.log('ok');
