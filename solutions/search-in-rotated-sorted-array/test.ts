import assert from 'node:assert/strict';
import { search } from './solution.ts';

assert.equal(search([4, 5, 6, 7, 0, 1, 2], 0), 4);
assert.equal(search([4, 5, 6, 7, 0, 1, 2], 3), -1); // absent
assert.equal(search([1], 0), -1); // single element, absent
assert.equal(search([1], 1), 0); // single element, found
assert.equal(search([3, 1], 1), 1); // two elements, rotated
assert.equal(search([3, 1], 3), 0);
assert.equal(search([1, 3], 3), 1); // two elements, not rotated
assert.equal(search([5, 1, 3], 5), 0);
assert.equal(search([], 1), -1);
// exhaustive: every size, every rotation offset, every target (present and absent)
for (let n = 1; n < 10; n++) {
	const base = Array.from({ length: n }, (_, i) => 2 * i);
	for (let k = 0; k < n; k++) {
		const arr = [...base.slice(k), ...base.slice(0, k)];
		for (let t = -2; t < 2 * n + 2; t++) {
			assert.equal(search(arr, t), arr.indexOf(t), `${arr} ${t}`);
		}
	}
}
console.log('ok');
