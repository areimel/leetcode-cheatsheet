// @start
import java.util.PriorityQueue;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(); // min-heap of the k largest so far
        for (int num : nums) {
            heap.offer(num);
            if (heap.size() > k) heap.poll(); // evict the smallest
        }
        return heap.peek(); // smallest of the k largest = kth largest
    }
}
// @end
