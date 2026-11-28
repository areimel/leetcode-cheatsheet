public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(3, s.lengthOfLongestSubstring("abcabcbb"));
        Check.eq(1, s.lengthOfLongestSubstring("bbbbb"));
        Check.eq(3, s.lengthOfLongestSubstring("pwwkew"));
        Check.eq(0, s.lengthOfLongestSubstring("")); // empty
        Check.eq(1, s.lengthOfLongestSubstring(" ")); // a space is a character
        Check.eq(2, s.lengthOfLongestSubstring("abba")); // stale index of 'a' must not move left backwards
        Check.eq(3, s.lengthOfLongestSubstring("dvdf"));
        Check.eq(5, s.lengthOfLongestSubstring("tmmzuxt"));
        Check.eq(6, s.lengthOfLongestSubstring("abcdef")); // all distinct
        System.out.println("ok");
    }
}
