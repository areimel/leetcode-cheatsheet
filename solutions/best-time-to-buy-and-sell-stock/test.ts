import assert from 'node:assert/strict';
import { maxProfit } from './solution.ts';

assert.equal(maxProfit([7, 1, 5, 3, 6, 4]), 5);
assert.equal(maxProfit([7, 6, 4, 3, 1]), 0); // only falls: don't trade
assert.equal(maxProfit([5]), 0); // single day
assert.equal(maxProfit([2, 4, 1]), 2); // the later low can't be used to sell earlier
assert.equal(maxProfit([3, 3, 3]), 0); // flat
assert.equal(maxProfit([2, 1, 2, 0, 1]), 1);
assert.equal(maxProfit([1, 10000]), 9999);
console.log('ok');
