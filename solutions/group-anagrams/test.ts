import assert from 'node:assert/strict';
import { groupAnagrams } from './solution.ts';

const norm = (groups: string[][]) =>
	groups.map((g) => [...g].sort()).sort((a, b) => a.join('|').localeCompare(b.join('|')));

assert.deepEqual(norm(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])), [
	['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]);
assert.deepEqual(norm(groupAnagrams([''])), [['']]); // empty string
assert.deepEqual(norm(groupAnagrams(['a'])), [['a']]); // single word
assert.deepEqual(norm(groupAnagrams(['', ''])), [['', '']]); // duplicate empties
assert.deepEqual(norm(groupAnagrams(['ab', 'ab', 'ba'])), [['ab', 'ab', 'ba']]); // duplicates
assert.deepEqual(norm(groupAnagrams(['abc', 'abd', 'aab', 'aba'])), [['aab', 'aba'], ['abc'], ['abd']]); // near misses
assert.deepEqual(groupAnagrams([]), []);
console.log('ok');
