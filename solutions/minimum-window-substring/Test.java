public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq("BANC", s.minWindow("ADOBECODEBANC", "ABC"));
        Check.eq("a", s.minWindow("a", "a"));
        Check.eq("", s.minWindow("a", "aa")); // not enough copies
        Check.eq("", s.minWindow("a", "b")); // char absent
        Check.eq("aa", s.minWindow("aa", "aa")); // duplicates in t
        Check.eq("b", s.minWindow("ab", "b"));
        Check.eq("abdec", s.minWindow("aabdec", "abc")); // leading surplus 'a'
        Check.eq("ba", s.minWindow("bba", "ab"));
        Check.eq("cabd", s.minWindow("abcabdebac", "cda"));
        System.out.println("ok");
    }
}
