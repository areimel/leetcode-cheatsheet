import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Node {
    public int val;
    public List<Node> neighbors;

    public Node() {
        val = 0;
        neighbors = new ArrayList<>();
    }

    public Node(int val) {
        this.val = val;
        neighbors = new ArrayList<>();
    }
}

// @start
class Solution {
    private final Map<Node, Node> clones = new HashMap<>(); // old node -> its clone (also the visited set)

    public Node cloneGraph(Node node) {
        if (node == null) return null;
        clones.clear();
        clones.put(node, new Node(node.val));
        dfs(node);
        return clones.get(node);
    }

    private void dfs(Node old) {
        for (Node nb : old.neighbors) {
            if (!clones.containsKey(nb)) {
                clones.put(nb, new Node(nb.val));
                dfs(nb);
            }
            clones.get(old).neighbors.add(clones.get(nb));
        }
    }
}
// @end
