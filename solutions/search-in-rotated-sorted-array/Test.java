public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(4, s.search(new int[] {4, 5, 6, 7, 0, 1, 2}, 0));
        Check.eq(-1, s.search(new int[] {4, 5, 6, 7, 0, 1, 2}, 3)); // absent
        Check.eq(-1, s.search(new int[] {1}, 0)); // single element, absent
        Check.eq(0, s.search(new int[] {1}, 1)); // single element, found
        Check.eq(1, s.search(new int[] {3, 1}, 1)); // two elements, rotated
        Check.eq(0, s.search(new int[] {3, 1}, 3));
        Check.eq(1, s.search(new int[] {1, 3}, 3)); // two elements, not rotated
        Check.eq(0, s.search(new int[] {5, 1, 3}, 5));
        Check.eq(-1, s.search(new int[] {}, 1));
        // exhaustive: every size, every rotation offset, every target (present and absent)
        for (int n = 1; n < 10; n++) {
            for (int k = 0; k < n; k++) {
                int[] arr = new int[n];
                for (int i = 0; i < n; i++) arr[i] = 2 * ((i + k) % n);
                for (int t = -2; t < 2 * n + 2; t++) {
                    int expected = -1;
                    for (int i = 0; i < n; i++) if (arr[i] == t) expected = i;
                    Check.eq(expected, s.search(arr, t));
                }
            }
        }
        System.out.println("ok");
    }
}
