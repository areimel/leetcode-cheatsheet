import java.util.List;

public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(List.of(5, 4, 3, 2, 1), DS.listToArray(s.reverseList(DS.buildList(1, 2, 3, 4, 5))));
        Check.eq(List.of(2, 1), DS.listToArray(s.reverseList(DS.buildList(1, 2))));
        Check.eq(List.of(7), DS.listToArray(s.reverseList(DS.buildList(7)))); // single node
        Check.isTrue(s.reverseList(DS.buildList()) == null, "empty list stays empty");
        Check.eq(List.of(-3, 2, 1, 1), DS.listToArray(s.reverseList(DS.buildList(1, 1, 2, -3)))); // duplicates, negatives
        System.out.println("ok");
    }
}
