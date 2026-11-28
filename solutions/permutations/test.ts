import assert from 'node:assert/strict';
import { permute } from './solution.ts';

const exact = (lists: number[][]) => lists.map((x) => x.join(',')).sort();

assert.deepEqual(exact(permute([1, 2, 3])), ['1,2,3', '1,3,2', '2,1,3', '2,3,1', '3,1,2', '3,2,1']);
assert.deepEqual(exact(permute([0, 1])), ['0,1', '1,0']);
assert.deepEqual(permute([1]), [[1]]); // single element
assert.deepEqual(exact(permute([-1, 0])), ['-1,0', '0,-1']); // negatives
const five = permute([1, 2, 3, 4, 5]);
assert.equal(five.length, 120); // n!
assert.equal(new Set(exact(five)).size, 120); // no duplicates
assert.ok(five.every((p) => [...p].sort((a, b) => a - b).join(',') === '1,2,3,4,5'));
console.log('ok');
