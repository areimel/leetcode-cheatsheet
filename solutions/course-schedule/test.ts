import assert from 'node:assert/strict';
import { canFinish } from './solution.ts';

assert.equal(canFinish(2, [[1, 0]]), true);
assert.equal(canFinish(2, [[1, 0], [0, 1]]), false); // two-course cycle
assert.equal(canFinish(1, [[0, 0]]), false); // self-dependency
assert.equal(canFinish(1, []), true); // single course
assert.equal(canFinish(5, []), true); // no prerequisites at all
assert.equal(canFinish(4, [[1, 0], [3, 2], [2, 3]]), false); // cycle hiding in a disconnected part
assert.equal(canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), true); // diamond, not a cycle
assert.equal(canFinish(3, [[1, 0], [2, 1], [0, 2]]), false); // three-course cycle
assert.equal(canFinish(4, [[1, 0], [2, 1]]), true); // chain plus an isolated course
assert.equal(canFinish(3, [[1, 0], [1, 0]]), true); // duplicate edge
console.log('ok');
