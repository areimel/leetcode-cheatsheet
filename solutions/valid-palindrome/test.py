from solution import is_palindrome

assert is_palindrome("A man, a plan, a canal: Panama") is True
assert is_palindrome("race a car") is False
assert is_palindrome(" ") is True  # only non-alphanumeric: empty after cleaning
assert is_palindrome("") is True
assert is_palindrome("a") is True
assert is_palindrome("0P") is False  # digits and letters are compared, case-folded
assert is_palindrome("ab_a") is True  # underscore is skipped
assert is_palindrome(".,") is True
assert is_palindrome("12321") is True
assert is_palindrome("ab") is False
print("ok")
