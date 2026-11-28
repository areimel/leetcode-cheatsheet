import assert from 'node:assert/strict';
import { search } from './solution.ts';

assert.equal(search([-1, 0, 3, 5, 9, 12], 9), 4);
assert.equal(search([-1, 0, 3, 5, 9, 12], 2), -1); // absent, between values
assert.equal(search([5], 5), 0); // single element, found
assert.equal(search([5], 4), -1); // single element, absent
assert.equal(search([], 1), -1); // empty
assert.equal(search([1, 3], 1), 0); // two elements, first
assert.equal(search([1, 3], 3), 1); // two elements, last
assert.equal(search([1, 3], 2), -1);
assert.equal(search([-1, 0, 3, 5, 9, 12], -5), -1); // below the minimum
assert.equal(search([-1, 0, 3, 5, 9, 12], 13), -1); // above the maximum
// exhaustive: every size, every present value and every gap
for (let n = 0; n < 12; n++) {
	const arr = Array.from({ length: n }, (_, i) => 2 * i - 7);
	for (let t = -12; t < 20; t++) {
		assert.equal(search(arr, t), arr.indexOf(t), `${arr} ${t}`);
	}
}
console.log('ok');
