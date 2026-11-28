public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(3, s.longestCommonSubsequence("abcde", "ace"));
        Check.eq(3, s.longestCommonSubsequence("abc", "abc")); // identical
        Check.eq(0, s.longestCommonSubsequence("abc", "def")); // nothing in common
        Check.eq(1, s.longestCommonSubsequence("a", "a")); // single characters
        Check.eq(0, s.longestCommonSubsequence("a", "b"));
        Check.eq(1, s.longestCommonSubsequence("bl", "yby"));
        Check.eq(0, s.longestCommonSubsequence("", "abc")); // empty string
        Check.eq(5, s.longestCommonSubsequence("abcba", "abcbcba"));
        Check.eq(2, s.longestCommonSubsequence("aaaa", "aa")); // repeated characters
        Check.eq(2, s.longestCommonSubsequence("ezupkr", "ubmrapg")); // order matters: u..r
        System.out.println("ok");
    }
}
