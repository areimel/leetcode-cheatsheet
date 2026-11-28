import { ListNode } from '../_lib/ts/ds.ts';
import { Heap } from '../_lib/ts/heap.ts';

// @start
export function mergeKLists(lists: (ListNode | null)[]): ListNode | null {
	// Heap: a standard binary heap (LeetCode provides MinPriorityQueue)
	const heap = new Heap<ListNode>((a, b) => a.val - b.val); // current head of each list
	for (const head of lists) if (head) heap.push(head);
	const dummy = new ListNode();
	let tail = dummy;
	while (heap.size > 0) {
		const node = heap.pop()!; // smallest value among all heads
		tail.next = node;
		tail = node;
		if (node.next) heap.push(node.next);
	}
	return dummy.next;
}
// @end
