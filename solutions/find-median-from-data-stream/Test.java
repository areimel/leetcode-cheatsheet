public class Test {
    static double[] medians(int... nums) {
        MedianFinder m = new MedianFinder();
        double[] out = new double[nums.length];
        for (int i = 0; i < nums.length; i++) {
            m.addNum(nums[i]);
            out[i] = m.findMedian();
        }
        return out;
    }

    public static void main(String[] args) {
        Check.eq(new double[] {1, 1.5, 2}, medians(1, 2, 3)); // LeetCode example
        Check.eq(new double[] {5}, medians(5)); // single element
        Check.eq(new double[] {2, 2, 2, 2}, medians(2, 2, 2, 2)); // duplicates
        Check.eq(new double[] {-1, -1.5, -2, -2.5, -3}, medians(-1, -2, -3, -4, -5)); // negatives, descending
        Check.eq(new double[] {5, 4.5, 4, 3.5, 3}, medians(5, 4, 3, 2, 1)); // descending input
        Check.eq(new double[] {6, 8, 6, 6, 6, 5.5, 6, 5.5, 5, 4, 3}, medians(6, 10, 2, 6, 5, 0, 6, 3, 1, 0, 0)); // mixed
        Check.eq(new double[] {0, 0}, medians(0, 0));
        Check.eq(new double[] {2147483647, 2147483647}, medians(2147483647, 2147483647)); // sum overflows int
        MedianFinder m = new MedianFinder(); // median reads must not change state
        m.addNum(1);
        m.addNum(3);
        Check.eq(2.0, m.findMedian());
        Check.eq(2.0, m.findMedian());
        System.out.println("ok");
    }
}
