import assert from 'node:assert/strict';
import { longestConsecutive } from './solution.ts';

assert.equal(longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
assert.equal(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
assert.equal(longestConsecutive([]), 0); // empty
assert.equal(longestConsecutive([5]), 1); // single element
assert.equal(longestConsecutive([1, 1, 1]), 1); // duplicates only
assert.equal(longestConsecutive([-3, -2, -1, 0, 1]), 5); // negatives
assert.equal(longestConsecutive([1, 3, 5, 7]), 1); // no runs
assert.equal(longestConsecutive([1, 2, 0, 1]), 3); // duplicate inside a run
console.log('ok');
