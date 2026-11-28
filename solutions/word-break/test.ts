import assert from 'node:assert/strict';
import { wordBreak } from './solution.ts';

assert.equal(wordBreak('leetcode', ['leet', 'code']), true);
assert.equal(wordBreak('applepenapple', ['apple', 'pen']), true); // word reuse
assert.equal(wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), false);
assert.equal(wordBreak('a', ['a']), true);
assert.equal(wordBreak('a', ['b']), false);
assert.equal(wordBreak('aaaaaaa', ['aaaa', 'aaa']), true); // 4 + 3
assert.equal(wordBreak('aaaaaaa', ['aaaa', 'aa']), false); // sums of 4s and 2s are even
assert.equal(wordBreak('cars', ['car', 'ca', 'rs']), true); // ca + rs; greedy "car" fails
console.log('ok');
