import java.util.*;

public class Test {
    // LeetCode adjacency list (node i is adj[i-1], values 1..n) -> node 1.
    static Node build(int[][] adj) {
        if (adj.length == 0) return null;
        Node[] nodes = new Node[adj.length];
        for (int i = 0; i < adj.length; i++) nodes[i] = new Node(i + 1);
        for (int i = 0; i < adj.length; i++) {
            for (int j : adj[i]) nodes[i].neighbors.add(nodes[j - 1]);
        }
        return nodes[0];
    }

    static Set<Node> reachable(Node start) {
        Set<Node> seen = Collections.newSetFromMap(new IdentityHashMap<>());
        Deque<Node> stack = new ArrayDeque<>();
        seen.add(start);
        stack.push(start);
        while (!stack.isEmpty()) {
            Node cur = stack.pop();
            for (Node nb : cur.neighbors) {
                if (seen.add(nb)) stack.push(nb);
            }
        }
        return seen;
    }

    static List<List<Integer>> toAdj(Node start) {
        List<Node> nodes = new ArrayList<>(reachable(start));
        nodes.sort(Comparator.comparingInt(n -> n.val));
        List<List<Integer>> out = new ArrayList<>();
        for (Node n : nodes) {
            List<Integer> row = new ArrayList<>();
            for (Node nb : n.neighbors) row.add(nb.val);
            out.add(row);
        }
        return out;
    }

    static List<List<Integer>> expected(int[][] adj) {
        List<List<Integer>> out = new ArrayList<>();
        for (int[] row : adj) {
            List<Integer> r = new ArrayList<>();
            for (int x : row) r.add(x);
            out.add(r);
        }
        return out;
    }

    static void check(int[][] adj) {
        Node original = build(adj);
        Node copy = new Solution().cloneGraph(original);
        if (original == null) {
            Check.isTrue(copy == null, "clone of null must be null");
            return;
        }
        Check.isTrue(copy != null, "clone must not be null");
        Check.eq(expected(adj), toAdj(copy)); // same structure and values
        // deep copy: no node object is shared
        Set<Node> orig = reachable(original);
        Set<Node> cp = reachable(copy);
        for (Node n : cp) Check.isTrue(!orig.contains(n), "clone shares a node with the original");
        Check.eq(adj.length, cp.size());
        // mutating the copy must not affect the original
        copy.val = 999;
        copy.neighbors.clear();
        Check.eq(expected(adj), toAdj(original));
    }

    public static void main(String[] args) {
        check(new int[][] {{2, 4}, {1, 3}, {2, 4}, {1, 3}}); // 4-cycle
        check(new int[][] {{}}); // single node, no neighbors
        check(new int[][] {}); // empty graph
        check(new int[][] {{2}, {1}}); // two nodes
        check(new int[][] {{2, 3}, {1, 3}, {1, 2}}); // triangle
        check(new int[][] {{2}, {1, 3}, {2, 4}, {3}}); // path
        check(new int[][] {{2, 3, 4}, {1}, {1}, {1}}); // star
        System.out.println("ok");
    }
}
