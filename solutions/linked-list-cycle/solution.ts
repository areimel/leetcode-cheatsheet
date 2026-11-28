import { ListNode } from '../_lib/ts/ds.ts';

// @start
export function hasCycle(head: ListNode | null): boolean {
	let slow = head;
	let fast = head;
	while (fast && fast.next) {
		slow = slow!.next;
		fast = fast.next.next; // fast moves two steps per slow step
		if (slow === fast) return true; // compare nodes, not values
	}
	return false;
}
// @end
