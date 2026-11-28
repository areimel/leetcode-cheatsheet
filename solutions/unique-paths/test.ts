import assert from 'node:assert/strict';
import { uniquePaths } from './solution.ts';

assert.equal(uniquePaths(3, 7), 28);
assert.equal(uniquePaths(3, 2), 3);
assert.equal(uniquePaths(1, 1), 1); // already at the goal
assert.equal(uniquePaths(1, 5), 1); // single row
assert.equal(uniquePaths(5, 1), 1); // single column
assert.equal(uniquePaths(3, 3), 6);
assert.equal(uniquePaths(7, 3), uniquePaths(3, 7)); // symmetric
assert.equal(uniquePaths(23, 12), 193536720); // large; fits in 32-bit int
console.log('ok');
