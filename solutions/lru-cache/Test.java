public class Test {
    public static void main(String[] args) {
        // LeetCode example
        LRUCache c = new LRUCache(2);
        c.put(1, 1);
        c.put(2, 2);
        Check.eq(1, c.get(1));
        c.put(3, 3); // evicts key 2
        Check.eq(-1, c.get(2));
        c.put(4, 4); // evicts key 1
        Check.eq(-1, c.get(1));
        Check.eq(3, c.get(3));
        Check.eq(4, c.get(4));

        // capacity 1
        c = new LRUCache(1);
        c.put(1, 1);
        c.put(2, 2);
        Check.eq(-1, c.get(1));
        Check.eq(2, c.get(2));

        // updating an existing key refreshes it and replaces the value, without evicting
        c = new LRUCache(2);
        c.put(1, 1);
        c.put(2, 2);
        c.put(1, 10);
        Check.eq(10, c.get(1));
        c.put(3, 3); // key 2 is now the least recently used
        Check.eq(-1, c.get(2));
        Check.eq(10, c.get(1));
        Check.eq(3, c.get(3));

        // get refreshes recency; a missed get does not change anything
        c = new LRUCache(2);
        Check.eq(-1, c.get(9));
        c.put(1, 1);
        c.put(2, 2);
        c.get(1);
        c.put(3, 3); // evicts 2, not 1
        Check.eq(1, c.get(1));
        Check.eq(-1, c.get(2));

        // repeated puts of one key at full capacity never evict others
        c = new LRUCache(2);
        c.put(1, 1);
        c.put(2, 2);
        c.put(2, 3);
        c.put(2, 4);
        Check.eq(1, c.get(1));
        Check.eq(4, c.get(2));
        System.out.println("ok");
    }
}
