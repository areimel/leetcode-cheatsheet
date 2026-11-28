// @start
export function dailyTemperatures(temperatures: number[]): number[] {
	const answer: number[] = new Array(temperatures.length).fill(0);
	const stack: number[] = []; // indices of days still waiting for a warmer day; temps decrease
	for (let i = 0; i < temperatures.length; i++) {
		while (stack.length > 0 && temperatures[stack[stack.length - 1]] < temperatures[i]) {
			const j = stack.pop()!;
			answer[j] = i - j;
		}
		stack.push(i);
	}
	return answer; // days left on the stack never see a warmer day: stay 0
}
// @end
