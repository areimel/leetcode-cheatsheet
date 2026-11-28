/** Generic binary heap. The root is the element that sorts first under `compare`. */
export class Heap<T> {
	private items: T[] = [];
	private compare: (a: T, b: T) => number;

	/** compare(a, b) < 0 means a comes out before b. Min-heap: (a, b) => a - b. */
	constructor(compare: (a: T, b: T) => number) {
		this.compare = compare;
	}

	get size(): number {
		return this.items.length;
	}

	peek(): T | undefined {
		return this.items[0];
	}

	push(value: T): void {
		const items = this.items;
		items.push(value);
		let i = items.length - 1;
		while (i > 0) {
			const parent = (i - 1) >> 1;
			if (this.compare(items[i], items[parent]) >= 0) break;
			[items[i], items[parent]] = [items[parent], items[i]];
			i = parent;
		}
	}

	pop(): T | undefined {
		const items = this.items;
		if (items.length === 0) return undefined;
		const top = items[0];
		const last = items.pop()!;
		if (items.length > 0) {
			items[0] = last;
			let i = 0;
			for (;;) {
				const left = 2 * i + 1;
				const right = left + 1;
				let best = i;
				if (left < items.length && this.compare(items[left], items[best]) < 0) best = left;
				if (right < items.length && this.compare(items[right], items[best]) < 0) best = right;
				if (best === i) break;
				[items[i], items[best]] = [items[best], items[i]];
				i = best;
			}
		}
		return top;
	}
}
