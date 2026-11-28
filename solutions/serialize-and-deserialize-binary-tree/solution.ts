import { TreeNode } from '../_lib/ts/ds.ts';

// @start
export class Codec {
	serialize(root: TreeNode | null): string {
		const out: string[] = [];
		function dfs(node: TreeNode | null): void {
			if (node === null) {
				out.push('#'); // null marker pins down the shape
				return;
			}
			out.push(String(node.val));
			dfs(node.left);
			dfs(node.right);
		}
		dfs(root);
		return out.join(',');
	}

	deserialize(data: string): TreeNode | null {
		const tokens = data.split(',');
		let i = 0;
		function build(): TreeNode | null {
			const token = tokens[i++]; // consume tokens in the same preorder
			if (token === '#') return null;
			const node = new TreeNode(Number(token));
			node.left = build();
			node.right = build();
			return node;
		}
		return build();
	}
}
// @end
