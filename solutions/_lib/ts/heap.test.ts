import assert from 'node:assert/strict';
import { Heap } from './heap.ts';

// empty heap
const empty = new Heap<number>((a, b) => a - b);
assert.equal(empty.size, 0);
assert.equal(empty.peek(), undefined);
assert.equal(empty.pop(), undefined);

// random pushes come out sorted (min-heap and max-heap), with duplicates and negatives
let seed = 12345;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648), seed);
for (let round = 0; round < 200; round++) {
	const n = round % 50;
	const values = Array.from({ length: n }, () => (rand() % 21) - 10);
	const minHeap = new Heap<number>((a, b) => a - b);
	const maxHeap = new Heap<number>((a, b) => b - a);
	for (const v of values) {
		minHeap.push(v);
		maxHeap.push(v);
	}
	assert.equal(minHeap.size, n);
	const sorted = [...values].sort((a, b) => a - b);
	if (n > 0) assert.equal(minHeap.peek(), sorted[0]);
	const outMin: number[] = [];
	const outMax: number[] = [];
	while (minHeap.size) outMin.push(minHeap.pop()!);
	while (maxHeap.size) outMax.push(maxHeap.pop()!);
	assert.deepEqual(outMin, sorted);
	assert.deepEqual(outMax, [...sorted].reverse());
}

// interleaved push/pop against a sorted-array model
const heap = new Heap<number>((a, b) => a - b);
const model: number[] = [];
for (let i = 0; i < 2000; i++) {
	if (model.length > 0 && rand() % 3 === 0) {
		model.sort((a, b) => a - b);
		assert.equal(heap.pop(), model.shift());
	} else {
		const v = (rand() % 100) - 50;
		heap.push(v);
		model.push(v);
	}
	assert.equal(heap.size, model.length);
}

// objects with a custom comparator
const byVal = new Heap<{ val: number }>((a, b) => a.val - b.val);
byVal.push({ val: 3 });
byVal.push({ val: 1 });
byVal.push({ val: 2 });
assert.equal(byVal.pop()!.val, 1);
console.log('ok');
