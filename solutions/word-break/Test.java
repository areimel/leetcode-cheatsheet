import java.util.List;

public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(true, s.wordBreak("leetcode", List.of("leet", "code")));
        Check.eq(true, s.wordBreak("applepenapple", List.of("apple", "pen"))); // word reuse
        Check.eq(false, s.wordBreak("catsandog", List.of("cats", "dog", "sand", "and", "cat")));
        Check.eq(true, s.wordBreak("a", List.of("a")));
        Check.eq(false, s.wordBreak("a", List.of("b")));
        Check.eq(true, s.wordBreak("aaaaaaa", List.of("aaaa", "aaa"))); // 4 + 3
        Check.eq(false, s.wordBreak("aaaaaaa", List.of("aaaa", "aa"))); // sums of 4s and 2s are even
        Check.eq(true, s.wordBreak("cars", List.of("car", "ca", "rs"))); // ca + rs; greedy "car" fails
        System.out.println("ok");
    }
}
