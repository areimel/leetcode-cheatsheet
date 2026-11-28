/** Shared LeetCode data structures and test helpers. */
export class ListNode {
	val: number;
	next: ListNode | null;
	constructor(val = 0, next: ListNode | null = null) {
		this.val = val;
		this.next = next;
	}
}

export class TreeNode {
	val: number;
	left: TreeNode | null;
	right: TreeNode | null;
	constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
		this.val = val;
		this.left = left;
		this.right = right;
	}
}

/** [1, 2, 3] -> 1 -> 2 -> 3 */
export function buildList(values: number[]): ListNode | null {
	const dummy = new ListNode();
	let tail = dummy;
	for (const value of values) {
		tail.next = new ListNode(value);
		tail = tail.next;
	}
	return dummy.next;
}

export function listToArray(head: ListNode | null): number[] {
	const values: number[] = [];
	for (let node = head; node; node = node.next) values.push(node.val);
	return values;
}

/** LeetCode level-order array, null for a missing node: [3, 9, 20, null, null, 15, 7] */
export function buildTree(values: (number | null)[]): TreeNode | null {
	if (values.length === 0 || values[0] == null) return null;
	const root = new TreeNode(values[0]);
	const queue: TreeNode[] = [root];
	let i = 1;
	while (queue.length && i < values.length) {
		const node = queue.shift()!;
		const left = values[i++];
		if (left != null) queue.push((node.left = new TreeNode(left)));
		const right = i < values.length ? values[i++] : null;
		if (right != null) queue.push((node.right = new TreeNode(right)));
	}
	return root;
}

/** Inverse of buildTree, with trailing nulls trimmed. */
export function treeToArray(root: TreeNode | null): (number | null)[] {
	const values: (number | null)[] = [];
	const queue: (TreeNode | null)[] = [root];
	while (queue.length) {
		const node = queue.shift()!;
		values.push(node ? node.val : null);
		if (node) queue.push(node.left, node.right);
	}
	while (values.length && values[values.length - 1] === null) values.pop();
	return values;
}
