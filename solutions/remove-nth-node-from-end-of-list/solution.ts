import { ListNode } from '../_lib/ts/ds.ts';

// @start
export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
	const dummy = new ListNode(0, head); // so removing the head is not a special case
	let fast = dummy;
	let slow = dummy;
	for (let i = 0; i < n; i++) fast = fast.next!; // open a gap of n nodes
	while (fast.next) {
		fast = fast.next;
		slow = slow.next!; // slow stops just before the target
	}
	slow.next = slow.next!.next;
	return dummy.next;
}
// @end
