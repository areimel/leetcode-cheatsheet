from solution import longest_common_subsequence as lcs

assert lcs("abcde", "ace") == 3
assert lcs("abc", "abc") == 3  # identical
assert lcs("abc", "def") == 0  # nothing in common
assert lcs("a", "a") == 1  # single characters
assert lcs("a", "b") == 0
assert lcs("bl", "yby") == 1
assert lcs("", "abc") == 0  # empty string
assert lcs("abcba", "abcbcba") == 5
assert lcs("aaaa", "aa") == 2  # repeated characters
assert lcs("ezupkr", "ubmrapg") == 2  # order matters: u..r
print("ok")
