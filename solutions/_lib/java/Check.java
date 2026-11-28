import java.util.Arrays;
import java.util.Objects;

/** Minimal assertions for Test.java files. */
public class Check {
    /** Deep equality: works for primitives, strings, collections, and (nested) arrays. */
    public static void eq(Object expected, Object actual) {
        if (!Objects.deepEquals(expected, actual)) {
            throw new AssertionError("expected " + show(expected) + " but got " + show(actual));
        }
    }

    public static void isTrue(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    private static String show(Object value) {
        String text = Arrays.deepToString(new Object[] {value});
        return text.substring(1, text.length() - 1);
    }
}
