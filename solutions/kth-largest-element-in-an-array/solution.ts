import { Heap } from '../_lib/ts/heap.ts';

// @start
export function findKthLargest(nums: number[], k: number): number {
	// Heap: a standard binary heap (LeetCode provides MinPriorityQueue)
	const heap = new Heap<number>((a, b) => a - b); // min-heap of the k largest so far
	for (const num of nums) {
		heap.push(num);
		if (heap.size > k) heap.pop(); // evict the smallest
	}
	return heap.peek()!; // smallest of the k largest = kth largest
}
// @end
