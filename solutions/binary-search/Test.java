public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(4, s.search(new int[] {-1, 0, 3, 5, 9, 12}, 9));
        Check.eq(-1, s.search(new int[] {-1, 0, 3, 5, 9, 12}, 2)); // absent, between values
        Check.eq(0, s.search(new int[] {5}, 5)); // single element, found
        Check.eq(-1, s.search(new int[] {5}, 4)); // single element, absent
        Check.eq(-1, s.search(new int[] {}, 1)); // empty
        Check.eq(0, s.search(new int[] {1, 3}, 1)); // two elements, first
        Check.eq(1, s.search(new int[] {1, 3}, 3)); // two elements, last
        Check.eq(-1, s.search(new int[] {1, 3}, 2));
        Check.eq(-1, s.search(new int[] {-1, 0, 3, 5, 9, 12}, -5)); // below the minimum
        Check.eq(-1, s.search(new int[] {-1, 0, 3, 5, 9, 12}, 13)); // above the maximum
        // exhaustive: every size, every present value and every gap
        for (int n = 0; n < 12; n++) {
            int[] arr = new int[n];
            for (int i = 0; i < n; i++) arr[i] = 2 * i - 7;
            for (int t = -12; t < 20; t++) {
                int expected = -1;
                for (int i = 0; i < n; i++) if (arr[i] == t) expected = i;
                Check.eq(expected, s.search(arr, t));
            }
        }
        System.out.println("ok");
    }
}
