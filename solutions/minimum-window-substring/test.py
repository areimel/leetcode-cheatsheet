from solution import min_window

assert min_window("ADOBECODEBANC", "ABC") == "BANC"
assert min_window("a", "a") == "a"
assert min_window("a", "aa") == ""  # not enough copies
assert min_window("a", "b") == ""  # char absent
assert min_window("aa", "aa") == "aa"  # duplicates in t
assert min_window("ab", "b") == "b"
assert min_window("aabdec", "abc") == "abdec"  # leading surplus 'a'
assert min_window("bba", "ab") == "ba"
assert min_window("abcabdebac", "cda") == "cabd"
print("ok")
