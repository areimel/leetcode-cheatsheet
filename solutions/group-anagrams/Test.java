import java.util.*;

public class Test {
    static List<List<String>> norm(List<List<String>> groups) {
        List<List<String>> out = new ArrayList<>();
        for (List<String> g : groups) {
            List<String> c = new ArrayList<>(g);
            Collections.sort(c);
            out.add(c);
        }
        out.sort(Comparator.comparing(g -> String.join("|", g)));
        return out;
    }

    static List<List<String>> lists(String[]... gs) {
        List<List<String>> out = new ArrayList<>();
        for (String[] g : gs) out.add(Arrays.asList(g));
        return out;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(lists(new String[] {"ate", "eat", "tea"}, new String[] {"bat"}, new String[] {"nat", "tan"}),
            norm(s.groupAnagrams(new String[] {"eat", "tea", "tan", "ate", "nat", "bat"})));
        Check.eq(lists(new String[] {""}), norm(s.groupAnagrams(new String[] {""}))); // empty string
        Check.eq(lists(new String[] {"a"}), norm(s.groupAnagrams(new String[] {"a"}))); // single word
        Check.eq(lists(new String[] {"", ""}), norm(s.groupAnagrams(new String[] {"", ""}))); // duplicate empties
        Check.eq(lists(new String[] {"ab", "ab", "ba"}), norm(s.groupAnagrams(new String[] {"ab", "ab", "ba"}))); // duplicates
        Check.eq(lists(new String[] {"aab", "aba"}, new String[] {"abc"}, new String[] {"abd"}),
            norm(s.groupAnagrams(new String[] {"abc", "abd", "aab", "aba"}))); // near misses
        Check.eq(new ArrayList<List<String>>(), s.groupAnagrams(new String[] {}));
        System.out.println("ok");
    }
}
