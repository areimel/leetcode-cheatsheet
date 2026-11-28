// @start
import java.util.Collections;
import java.util.PriorityQueue;

class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // max-heap: smaller half
    private final PriorityQueue<Integer> high = new PriorityQueue<>(); // min-heap: larger half

    public void addNum(int num) {
        // Route through low so the largest of the small half moves to high
        low.offer(num);
        high.offer(low.poll());
        if (high.size() > low.size()) low.offer(high.poll()); // low: same size or one bigger
    }

    public double findMedian() {
        if (low.size() > high.size()) return low.peek();
        return ((long) low.peek() + high.peek()) / 2.0; // long: avoid int overflow
    }
}
// @end
