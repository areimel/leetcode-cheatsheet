import assert from 'node:assert/strict';
import { orangesRotting } from './solution.ts';

// Each call gets a fresh literal because the solution mutates the grid.
assert.equal(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4);
assert.equal(orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1); // bottom-left is unreachable
assert.equal(orangesRotting([[0, 2]]), 0); // nothing fresh
assert.equal(orangesRotting([[0]]), 0); // empty cells only
assert.equal(orangesRotting([[1]]), -1); // fresh but no rotten source
assert.equal(orangesRotting([[2, 2], [2, 2]]), 0); // all rotten already
assert.equal(orangesRotting([[1, 2]]), 1);
assert.equal(orangesRotting([[2, 1, 1, 1, 1]]), 4); // a long line
assert.equal(orangesRotting([[2, 1, 0, 1]]), -1); // blocked by an empty cell
assert.equal(orangesRotting([[2, 1, 1, 2]]), 1); // multi-source: two sources meet in the middle
assert.equal(orangesRotting([[2, 1, 1, 1, 1, 2]]), 2); // multi-source again
console.log('ok');
