public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(true, s.isValid("()"));
        Check.eq(true, s.isValid("()[]{}"));
        Check.eq(false, s.isValid("(]"));
        Check.eq(false, s.isValid("([)]")); // right characters, wrong nesting
        Check.eq(true, s.isValid("{[]}"));
        Check.eq(false, s.isValid("(")); // unclosed opener left over
        Check.eq(false, s.isValid("]")); // closer with an empty stack
        Check.eq(true, s.isValid(""));
        Check.eq(false, s.isValid("(("));
        Check.eq(false, s.isValid("(()"));
        System.out.println("ok");
    }
}
