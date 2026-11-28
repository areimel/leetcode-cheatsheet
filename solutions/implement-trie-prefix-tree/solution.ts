// @start
class TrieNode {
	children = new Map<string, TrieNode>(); // char -> TrieNode
	isWord = false;
}

export class Trie {
	private root = new TrieNode();

	insert(word: string): void {
		let node = this.root;
		for (const ch of word) {
			if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
			node = node.children.get(ch)!;
		}
		node.isWord = true;
	}

	search(word: string): boolean {
		const node = this.find(word);
		return node !== null && node.isWord;
	}

	startsWith(prefix: string): boolean {
		return this.find(prefix) !== null;
	}

	// Follow s from the root; return the node it ends on, or null.
	private find(s: string): TrieNode | null {
		let node = this.root;
		for (const ch of s) {
			const next = node.children.get(ch);
			if (next === undefined) return null;
			node = next;
		}
		return node;
	}
}
// @end
