// @start
export function isValid(s: string): boolean {
	const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }; // closer -> its opener
	const stack: string[] = [];
	for (const ch of s) {
		if (ch in pairs) {
			if (stack.length === 0 || stack.pop() !== pairs[ch]) return false;
		} else {
			stack.push(ch);
		}
	}
	return stack.length === 0; // leftover openers mean unmatched
}
// @end
