import { Heap } from '../_lib/ts/heap.ts';

// @start
export class MedianFinder {
	// Heap: a standard binary heap (LeetCode provides MinPriorityQueue / MaxPriorityQueue)
	private low = new Heap<number>((a, b) => b - a); // max-heap: the smaller half
	private high = new Heap<number>((a, b) => a - b); // min-heap: the larger half

	addNum(num: number): void {
		// Route through low so the largest of the small half moves to high
		this.low.push(num);
		this.high.push(this.low.pop()!);
		if (this.high.size > this.low.size) this.low.push(this.high.pop()!); // low: same size or one bigger
	}

	findMedian(): number {
		if (this.low.size > this.high.size) return this.low.peek()!;
		return (this.low.peek()! + this.high.peek()!) / 2;
	}
}
// @end
