import assert from 'node:assert/strict';
import { lengthOfLongestSubstring as f } from './solution.ts';

assert.equal(f('abcabcbb'), 3);
assert.equal(f('bbbbb'), 1);
assert.equal(f('pwwkew'), 3);
assert.equal(f(''), 0); // empty
assert.equal(f(' '), 1); // a space is a character
assert.equal(f('abba'), 2); // stale index of 'a' must not move left backwards
assert.equal(f('dvdf'), 3);
assert.equal(f('tmmzuxt'), 5);
assert.equal(f('abcdef'), 6); // all distinct
console.log('ok');
