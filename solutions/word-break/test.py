from solution import word_break

assert word_break("leetcode", ["leet", "code"]) is True
assert word_break("applepenapple", ["apple", "pen"]) is True  # word reuse
assert word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]) is False
assert word_break("a", ["a"]) is True
assert word_break("a", ["b"]) is False
assert word_break("aaaaaaa", ["aaaa", "aaa"]) is True  # 4 + 3
assert word_break("aaaaaaa", ["aaaa", "aa"]) is False  # sums of 4s and 2s are even
assert word_break("cars", ["car", "ca", "rs"]) is True  # ca + rs; greedy "car" fails
print("ok")
