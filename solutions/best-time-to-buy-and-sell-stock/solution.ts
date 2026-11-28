// @start
export function maxProfit(prices: number[]): number {
	let lowest = Infinity; // cheapest price seen so far
	let best = 0;
	for (const price of prices) {
		lowest = Math.min(lowest, price);
		best = Math.max(best, price - lowest); // sell today, bought at the lowest
	}
	return best;
}
// @end
