// @start
class Solution {
    public int maxProfit(int[] prices) {
        int lowest = Integer.MAX_VALUE; // cheapest price seen so far
        int best = 0;
        for (int price : prices) {
            lowest = Math.min(lowest, price);
            best = Math.max(best, price - lowest); // sell today, bought at the lowest
        }
        return best;
    }
}
// @end
