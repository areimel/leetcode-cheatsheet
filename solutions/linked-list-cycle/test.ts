import assert from 'node:assert/strict';
import { ListNode, buildList } from '../_lib/ts/ds.ts';
import { hasCycle } from './solution.ts';

/** Build a list, then point the tail at index pos (-1 = no cycle). */
function withCycle(values: number[], pos: number): ListNode | null {
	const head = buildList(values);
	if (pos >= 0) {
		const nodes: ListNode[] = [];
		for (let node = head; node; node = node.next) nodes.push(node);
		nodes[nodes.length - 1].next = nodes[pos];
	}
	return head;
}

assert.equal(hasCycle(withCycle([3, 2, 0, -4], 1)), true);
assert.equal(hasCycle(withCycle([1, 2], 0)), true); // tail points at head
assert.equal(hasCycle(withCycle([1], 0)), true); // single node pointing at itself
assert.equal(hasCycle(withCycle([1], -1)), false); // single node, no cycle
assert.equal(hasCycle(null), false); // empty list
assert.equal(hasCycle(withCycle([1, 2, 3, 4, 5], -1)), false);
assert.equal(hasCycle(withCycle([1, 1, 1, 1], -1)), false); // equal values are not a cycle
assert.equal(hasCycle(withCycle([1, 1, 1, 1], 3)), true); // cycle of length 1 at the end
console.log('ok');
