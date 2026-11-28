// @start
import java.util.HashMap;
import java.util.Map;

class LRUCache {
    private static class Node {
        int key, val;
        Node prev, next;

        Node(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    private final int capacity;
    private final Map<Integer, Node> nodes = new HashMap<>(); // key -> node, for O(1) lookup
    private final Node head = new Node(0, 0), tail = new Node(0, 0); // sentinels: head.next is the most recent

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    private void unlink(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void pushFront(Node node) {
        node.prev = head;
        node.next = head.next;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        Node node = nodes.get(key);
        if (node == null) return -1;
        unlink(node);
        pushFront(node); // now the most recently used
        return node.val;
    }

    public void put(int key, int value) {
        Node old = nodes.get(key);
        if (old != null) unlink(old);
        Node node = new Node(key, value);
        nodes.put(key, node);
        pushFront(node);
        if (nodes.size() > capacity) {
            Node lru = tail.prev; // least recently used sits before the tail sentinel
            unlink(lru);
            nodes.remove(lru.key);
        }
    }
}
// @end
