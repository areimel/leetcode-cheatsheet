import { ListNode } from '../_lib/ts/ds.ts';

// @start
export function reverseList(head: ListNode | null): ListNode | null {
	let prev: ListNode | null = null;
	while (head) {
		const next: ListNode | null = head.next; // save before overwriting
		head.next = prev; // flip the arrow
		prev = head;
		head = next;
	}
	return prev;
}
// @end
