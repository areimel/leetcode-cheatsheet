export class Node {
	val: number;
	neighbors: Node[];
	constructor(val: number = 0, neighbors: Node[] = []) {
		this.val = val;
		this.neighbors = neighbors;
	}
}

// @start
export function cloneGraph(node: Node | null): Node | null {
	if (node === null) return null;
	const clones = new Map<Node, Node>([[node, new Node(node.val)]]); // old -> clone (also the visited set)

	function dfs(old: Node): void {
		for (const nb of old.neighbors) {
			if (!clones.has(nb)) {
				clones.set(nb, new Node(nb.val));
				dfs(nb);
			}
			clones.get(old)!.neighbors.push(clones.get(nb)!);
		}
	}

	dfs(node);
	return clones.get(node)!;
}
// @end
