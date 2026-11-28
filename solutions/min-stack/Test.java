public class Test {
    public static void main(String[] args) {
        MinStack s = new MinStack();
        s.push(-2);
        s.push(0);
        s.push(-3);
        Check.eq(-3, s.getMin());
        s.pop();
        Check.eq(0, s.top());
        Check.eq(-2, s.getMin()); // min must roll back after popping the old minimum

        MinStack d = new MinStack(); // duplicate minimums: popping one copy must keep the other
        d.push(1);
        d.push(1);
        d.pop();
        Check.eq(1, d.getMin());
        Check.eq(1, d.top());

        MinStack m = new MinStack(); // single element, then new smaller and larger values
        m.push(5);
        Check.eq(5, m.top());
        Check.eq(5, m.getMin());
        m.push(7);
        Check.eq(7, m.top());
        Check.eq(5, m.getMin());
        m.push(3);
        Check.eq(3, m.getMin());
        m.pop();
        m.pop();
        Check.eq(5, m.top());
        Check.eq(5, m.getMin());

        MinStack n = new MinStack(); // extreme values
        n.push(Integer.MAX_VALUE);
        n.push(Integer.MIN_VALUE);
        Check.eq(Integer.MIN_VALUE, n.getMin());
        n.pop();
        Check.eq(Integer.MAX_VALUE, n.getMin());
        System.out.println("ok");
    }
}
