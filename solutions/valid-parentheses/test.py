from solution import is_valid

assert is_valid("()") is True
assert is_valid("()[]{}") is True
assert is_valid("(]") is False
assert is_valid("([)]") is False  # right characters, wrong nesting
assert is_valid("{[]}") is True
assert is_valid("(") is False  # unclosed opener left over
assert is_valid("]") is False  # closer with an empty stack
assert is_valid("") is True
assert is_valid("((") is False
assert is_valid("(()") is False
print("ok")
