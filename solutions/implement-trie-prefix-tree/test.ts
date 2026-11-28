import assert from 'node:assert/strict';
import { Trie } from './solution.ts';

// LeetCode example
let t = new Trie();
t.insert('apple');
assert.equal(t.search('apple'), true);
assert.equal(t.search('app'), false); // prefix only, not a word
assert.equal(t.startsWith('app'), true);
t.insert('app');
assert.equal(t.search('app'), true); // word that is a prefix of another word

// empty trie
const e = new Trie();
assert.equal(e.search('a'), false);
assert.equal(e.startsWith('a'), false);
assert.equal(e.search(''), false); // nothing inserted, root is not a word
assert.equal(e.startsWith(''), true); // empty prefix matches trivially

// longer than anything stored, diverging, and non-matching
t = new Trie();
t.insert('apple');
assert.equal(t.search('apples'), false); // stored word is a prefix of the query
assert.equal(t.startsWith('apples'), false);
assert.equal(t.startsWith('apx'), false); // diverges mid-way
assert.equal(t.search('banana'), false);
assert.equal(t.startsWith('b'), false);

// repeated inserts change nothing
t = new Trie();
t.insert('a');
t.insert('a');
assert.equal(t.search('a'), true);
assert.equal(t.startsWith('a'), true);
assert.equal(t.search('aa'), false);

// shared prefixes and single chars
t = new Trie();
for (const w of ['car', 'card', 'care', 'cat', 'dog']) t.insert(w);
for (const w of ['car', 'card', 'care', 'cat']) assert.equal(t.search(w), true);
assert.equal(t.search('ca'), false);
for (const p of ['ca', 'car', 'd']) assert.equal(t.startsWith(p), true);
assert.equal(t.search('cart'), false);
assert.equal(t.startsWith('cart'), false);
assert.equal(t.search('do'), false);
assert.equal(t.startsWith('do'), true);
console.log('ok');
