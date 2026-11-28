import assert from 'node:assert/strict';
import { dailyTemperatures } from './solution.ts';

assert.deepEqual(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
assert.deepEqual(dailyTemperatures([30, 40, 50, 60]), [1, 1, 1, 0]);
assert.deepEqual(dailyTemperatures([30, 60, 90]), [1, 1, 0]);
assert.deepEqual(dailyTemperatures([90, 80, 70]), [0, 0, 0]); // strictly decreasing
assert.deepEqual(dailyTemperatures([50, 50, 50]), [0, 0, 0]); // equal is not warmer
assert.deepEqual(dailyTemperatures([60, 50, 50, 70]), [3, 2, 1, 0]); // equal temps both wait
assert.deepEqual(dailyTemperatures([55]), [0]);
assert.deepEqual(dailyTemperatures([]), []);
console.log('ok');
