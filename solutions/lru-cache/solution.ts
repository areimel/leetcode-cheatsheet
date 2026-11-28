// @start
class Node {
	key: number;
	val: number;
	prev: Node | null = null;
	next: Node | null = null;
	constructor(key = 0, val = 0) {
		this.key = key;
		this.val = val;
	}
}

export class LRUCache {
	private capacity: number;
	private nodes = new Map<number, Node>(); // key -> node, for O(1) lookup
	private head = new Node(); // sentinels: head.next is the most recent
	private tail = new Node();

	constructor(capacity: number) {
		this.capacity = capacity;
		this.head.next = this.tail;
		this.tail.prev = this.head;
	}

	private unlink(node: Node): void {
		node.prev!.next = node.next;
		node.next!.prev = node.prev;
	}

	private pushFront(node: Node): void {
		node.prev = this.head;
		node.next = this.head.next;
		this.head.next!.prev = node;
		this.head.next = node;
	}

	get(key: number): number {
		const node = this.nodes.get(key);
		if (!node) return -1;
		this.unlink(node);
		this.pushFront(node); // now the most recently used
		return node.val;
	}

	put(key: number, value: number): void {
		const old = this.nodes.get(key);
		if (old) this.unlink(old);
		const node = new Node(key, value);
		this.nodes.set(key, node);
		this.pushFront(node);
		if (this.nodes.size > this.capacity) {
			const lru = this.tail.prev!; // least recently used sits before the tail sentinel
			this.unlink(lru);
			this.nodes.delete(lru.key);
		}
	}
}
// @end
