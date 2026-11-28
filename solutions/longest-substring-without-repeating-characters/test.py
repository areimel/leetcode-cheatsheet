from solution import length_of_longest_substring as f

assert f("abcabcbb") == 3
assert f("bbbbb") == 1
assert f("pwwkew") == 3
assert f("") == 0  # empty
assert f(" ") == 1  # a space is a character
assert f("abba") == 2  # stale index of 'a' must not move left backwards
assert f("dvdf") == 3
assert f("tmmzuxt") == 5
assert f("abcdef") == 6  # all distinct
print("ok")
