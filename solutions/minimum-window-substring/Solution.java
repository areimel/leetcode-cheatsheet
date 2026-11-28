// @start
class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128]; // chars still needed; negative = surplus
        for (char c : t.toCharArray()) need[c]++;
        int missing = t.length(); // required chars not yet covered
        int bestStart = 0, bestLen = Integer.MAX_VALUE;
        int left = 0;
        for (int right = 0; right < s.length(); right++) {
            if (need[s.charAt(right)] > 0) missing--; // this char was still needed
            need[s.charAt(right)]--;
            if (missing == 0) {
                while (need[s.charAt(left)] < 0) { // leftmost char is surplus
                    need[s.charAt(left)]++;
                    left++;
                }
                if (right - left + 1 < bestLen) {
                    bestStart = left;
                    bestLen = right - left + 1;
                }
                need[s.charAt(left)]++; // drop a required char
                missing++;
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }
}
// @end
