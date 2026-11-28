import java.util.*;

public class Test {
    static List<List<Integer>> levels(Integer... values) {
        return new Solution().levelOrder(DS.buildTree(values));
    }

    public static void main(String[] args) {
        Check.eq(List.of(List.of(3), List.of(9, 20), List.of(15, 7)), levels(3, 9, 20, null, null, 15, 7));
        Check.eq(List.of(List.of(1)), levels(1)); // single node
        Check.eq(List.of(), levels()); // empty tree
        Check.eq(List.of(List.of(1), List.of(2), List.of(3), List.of(4)), levels(1, 2, null, 3, null, 4)); // left-skewed
        Check.eq(List.of(List.of(1), List.of(2), List.of(3)), levels(1, null, 2, null, 3)); // right-skewed
        Check.eq(List.of(List.of(1), List.of(2, 3), List.of(4, 5)), levels(1, 2, 3, 4, null, null, 5)); // gaps in a level
        Check.eq(List.of(List.of(-1), List.of(-2, -3)), levels(-1, -2, -3)); // negatives
        System.out.println("ok");
    }
}
