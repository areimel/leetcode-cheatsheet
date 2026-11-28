import assert from 'node:assert/strict';
import { coinChange } from './solution.ts';

assert.equal(coinChange([1, 2, 5], 11), 3); // 5 + 5 + 1
assert.equal(coinChange([2], 3), -1); // unreachable
assert.equal(coinChange([1], 0), 0); // amount 0 needs no coins
assert.equal(coinChange([2], 0), 0);
assert.equal(coinChange([1, 3, 4], 6), 2); // 3 + 3; greedy (4 + 1 + 1) gives 3
assert.equal(coinChange([5, 10], 3), -1); // every coin larger than amount
assert.equal(coinChange([186, 419, 83, 408], 6249), 20);
assert.equal(coinChange([2, 5], 7), 2);
console.log('ok');
