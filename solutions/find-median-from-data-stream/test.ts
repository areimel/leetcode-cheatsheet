import assert from 'node:assert/strict';
import { MedianFinder } from './solution.ts';

function medians(nums: number[]): number[] {
	const m = new MedianFinder();
	return nums.map((n) => {
		m.addNum(n);
		return m.findMedian();
	});
}

assert.deepEqual(medians([1, 2, 3]), [1, 1.5, 2]); // LeetCode example
assert.deepEqual(medians([5]), [5]); // single element
assert.deepEqual(medians([2, 2, 2, 2]), [2, 2, 2, 2]); // duplicates
assert.deepEqual(medians([-1, -2, -3, -4, -5]), [-1, -1.5, -2, -2.5, -3]); // negatives, descending
assert.deepEqual(medians([5, 4, 3, 2, 1]), [5, 4.5, 4, 3.5, 3]); // descending input
assert.deepEqual(medians([6, 10, 2, 6, 5, 0, 6, 3, 1, 0, 0]), [6, 8, 6, 6, 6, 5.5, 6, 5.5, 5, 4, 3]); // mixed
assert.deepEqual(medians([0, 0]), [0, 0]);
assert.deepEqual(medians([2147483647, 2147483647]), [2147483647, 2147483647]);
const m = new MedianFinder(); // median reads must not change state
m.addNum(1);
m.addNum(3);
assert.equal(m.findMedian(), 2);
assert.equal(m.findMedian(), 2);
console.log('ok');
