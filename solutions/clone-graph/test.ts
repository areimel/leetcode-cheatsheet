import assert from 'node:assert/strict';
import { Node, cloneGraph } from './solution.ts';

// LeetCode adjacency list (node i is adj[i-1], values 1..n) -> node 1.
function build(adj: number[][]): Node | null {
	if (adj.length === 0) return null;
	const nodes = adj.map((_, i) => new Node(i + 1));
	adj.forEach((nbs, i) => {
		nodes[i].neighbors = nbs.map((j) => nodes[j - 1]);
	});
	return nodes[0];
}

function reachable(start: Node): Set<Node> {
	const seen = new Set<Node>([start]);
	const stack = [start];
	while (stack.length) {
		const cur = stack.pop()!;
		for (const nb of cur.neighbors) {
			if (!seen.has(nb)) {
				seen.add(nb);
				stack.push(nb);
			}
		}
	}
	return seen;
}

function toAdj(start: Node): number[][] {
	return [...reachable(start)]
		.sort((a, b) => a.val - b.val)
		.map((n) => n.neighbors.map((nb) => nb.val));
}

function check(adj: number[][]): void {
	const original = build(adj);
	const copy = cloneGraph(original);
	if (original === null) {
		assert.equal(copy, null);
		return;
	}
	assert.notEqual(copy, null);
	assert.deepEqual(toAdj(copy!), adj); // same structure and values
	// deep copy: no node object is shared
	const orig = reachable(original);
	const cp = reachable(copy!);
	for (const n of cp) assert.equal(orig.has(n), false);
	assert.equal(cp.size, adj.length);
	// mutating the copy must not affect the original
	copy!.val = 999;
	copy!.neighbors.length = 0;
	assert.deepEqual(toAdj(original), adj);
}

check([[2, 4], [1, 3], [2, 4], [1, 3]]); // 4-cycle
check([[]]); // single node, no neighbors
check([]); // empty graph
check([[2], [1]]); // two nodes
check([[2, 3], [1, 3], [1, 2]]); // triangle
check([[2], [1, 3], [2, 4], [3]]); // path
check([[2, 3, 4], [1], [1], [1]]); // star
console.log('ok');
