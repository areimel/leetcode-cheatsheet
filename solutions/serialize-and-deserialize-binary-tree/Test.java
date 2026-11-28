import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Test {
    static List<Integer> roundTrip(Integer... values) {
        Codec codec = new Codec();
        String data = codec.serialize(DS.buildTree(values));
        TreeNode tree = codec.deserialize(data);
        Check.eq(data, codec.serialize(tree)); // stable
        return DS.treeToArray(tree);
    }

    static void check(Integer... values) {
        Check.eq(new ArrayList<>(Arrays.asList(values)), roundTrip(values));
    }

    public static void main(String[] args) {
        check(); // empty
        check(1);
        check(1, 2, 3, null, null, 4, 5);
        check(1, null, 2, null, 3, null, 4); // right-skewed
        check(1, 2, null, 3, null, 4); // left-skewed
        check(-1, -2, -3, null, -4); // negatives
        check(0, 0, 0); // duplicates and zero
        check(1000, -1000, 1000);
        check(5, 2, 13, null, null, 7, null, null, 9);
        check(10, 20, 30, 40, 50, 60, 70);
        System.out.println("ok");
    }
}
