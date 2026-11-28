public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(true, s.isPalindrome("A man, a plan, a canal: Panama"));
        Check.eq(false, s.isPalindrome("race a car"));
        Check.eq(true, s.isPalindrome(" ")); // only non-alphanumeric: empty after cleaning
        Check.eq(true, s.isPalindrome(""));
        Check.eq(true, s.isPalindrome("a"));
        Check.eq(false, s.isPalindrome("0P")); // digits and letters are compared, case-folded
        Check.eq(true, s.isPalindrome("ab_a")); // underscore is skipped
        Check.eq(true, s.isPalindrome(".,"));
        Check.eq(true, s.isPalindrome("12321"));
        Check.eq(false, s.isPalindrome("ab"));
        System.out.println("ok");
    }
}
