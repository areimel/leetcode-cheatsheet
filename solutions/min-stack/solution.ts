// @start
export class MinStack {
	private stack: [number, number][] = []; // [value, minimum of everything at or below it]

	push(val: number): void {
		const low = this.stack.length ? Math.min(val, this.stack[this.stack.length - 1][1]) : val;
		this.stack.push([val, low]);
	}

	pop(): void {
		this.stack.pop();
	}

	top(): number {
		return this.stack[this.stack.length - 1][0];
	}

	getMin(): number {
		return this.stack[this.stack.length - 1][1];
	}
}
// @end
