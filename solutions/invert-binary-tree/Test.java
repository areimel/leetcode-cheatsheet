import java.util.Arrays;
import java.util.Collections;

public class Test {
    static Object inv(Integer... values) {
        return DS.treeToArray(new Solution().invertTree(DS.buildTree(values)));
    }

    public static void main(String[] args) {
        Check.eq(Arrays.asList(4, 7, 2, 9, 6, 3, 1), inv(4, 2, 7, 1, 3, 6, 9));
        Check.eq(Arrays.asList(2, 3, 1), inv(2, 1, 3));
        Check.eq(Collections.emptyList(), inv()); // empty tree
        Check.eq(Arrays.asList(1), inv(1)); // single node
        Check.eq(Arrays.asList(1, null, 2, null, 3), inv(1, 2, null, 3)); // left-skewed -> right-skewed
        Check.eq(Arrays.asList(1, 2, null, 3), inv(1, null, 2, null, 3)); // right-skewed -> left-skewed
        Check.eq(Arrays.asList(1, 3, 2, null, null, 4), inv(1, 2, 3, null, 4)); // uneven children
        System.out.println("ok");
    }
}
