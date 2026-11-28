import assert from 'node:assert/strict';
import { climbStairs } from './solution.ts';

assert.equal(climbStairs(1), 1); // smallest input
assert.equal(climbStairs(2), 2);
assert.equal(climbStairs(3), 3);
assert.equal(climbStairs(4), 5);
assert.equal(climbStairs(5), 8);
assert.equal(climbStairs(10), 89);
assert.equal(climbStairs(45), 1836311903); // largest allowed n, fits in 32 bits
console.log('ok');
