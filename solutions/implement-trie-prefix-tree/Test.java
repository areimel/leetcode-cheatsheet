public class Test {
    public static void main(String[] args) {
        // LeetCode example
        Trie t = new Trie();
        t.insert("apple");
        Check.eq(true, t.search("apple"));
        Check.eq(false, t.search("app")); // prefix only, not a word
        Check.eq(true, t.startsWith("app"));
        t.insert("app");
        Check.eq(true, t.search("app")); // word that is a prefix of another word

        // empty trie
        Trie e = new Trie();
        Check.eq(false, e.search("a"));
        Check.eq(false, e.startsWith("a"));
        Check.eq(false, e.search("")); // nothing inserted, root is not a word
        Check.eq(true, e.startsWith("")); // empty prefix matches trivially

        // longer than anything stored, diverging, and non-matching
        t = new Trie();
        t.insert("apple");
        Check.eq(false, t.search("apples")); // stored word is a prefix of the query
        Check.eq(false, t.startsWith("apples"));
        Check.eq(false, t.startsWith("apx")); // diverges mid-way
        Check.eq(false, t.search("banana"));
        Check.eq(false, t.startsWith("b"));

        // repeated inserts change nothing
        t = new Trie();
        t.insert("a");
        t.insert("a");
        Check.eq(true, t.search("a"));
        Check.eq(true, t.startsWith("a"));
        Check.eq(false, t.search("aa"));

        // shared prefixes and single chars
        t = new Trie();
        for (String w : new String[] {"car", "card", "care", "cat", "dog"}) t.insert(w);
        for (String w : new String[] {"car", "card", "care", "cat"}) Check.eq(true, t.search(w));
        Check.eq(false, t.search("ca"));
        for (String p : new String[] {"ca", "car", "d"}) Check.eq(true, t.startsWith(p));
        Check.eq(false, t.search("cart"));
        Check.eq(false, t.startsWith("cart"));
        Check.eq(false, t.search("do"));
        Check.eq(true, t.startsWith("do"));
        System.out.println("ok");
    }
}
