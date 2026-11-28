public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(new int[] {0, 1}, s.twoSum(new int[] {2, 7, 11, 15}, 9));
        Check.eq(new int[] {1, 2}, s.twoSum(new int[] {3, 2, 4}, 6));
        Check.eq(new int[] {0, 1}, s.twoSum(new int[] {3, 3}, 6)); // duplicates: must not reuse one element
        Check.eq(new int[] {2, 4}, s.twoSum(new int[] {-1, -2, -3, -4, -5}, -8)); // negatives
        Check.eq(new int[] {0, 3}, s.twoSum(new int[] {0, 4, 3, 0}, 0)); // zero target
        System.out.println("ok");
    }
}
