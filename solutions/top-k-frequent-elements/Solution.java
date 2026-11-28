// @start
import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int num : nums) count.merge(num, 1, Integer::sum);

        // buckets[f] holds the numbers that appear exactly f times
        List<Integer>[] buckets = new List[nums.length + 1];
        for (int i = 0; i < buckets.length; i++) buckets[i] = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : count.entrySet()) {
            buckets[e.getValue()].add(e.getKey());
        }

        int[] result = new int[k];
        int size = 0;
        for (int freq = nums.length; freq > 0 && size < k; freq--) { // most frequent first
            for (int num : buckets[freq]) {
                if (size == k) break;
                result[size++] = num;
            }
        }
        return result;
    }
}
// @end
