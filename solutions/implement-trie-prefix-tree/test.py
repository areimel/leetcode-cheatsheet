from solution import Trie

# LeetCode example
t = Trie()
t.insert("apple")
assert t.search("apple") is True
assert t.search("app") is False  # prefix only, not a word
assert t.starts_with("app") is True
t.insert("app")
assert t.search("app") is True  # word that is a prefix of another word

# empty trie
e = Trie()
assert e.search("a") is False
assert e.starts_with("a") is False
assert e.search("") is False  # nothing inserted, root is not a word
assert e.starts_with("") is True  # empty prefix matches trivially

# longer than anything stored, diverging, and non-matching
t = Trie()
t.insert("apple")
assert t.search("apples") is False  # stored word is a prefix of the query
assert t.starts_with("apples") is False
assert t.starts_with("apx") is False  # diverges mid-way
assert t.search("banana") is False
assert t.starts_with("b") is False

# repeated inserts change nothing
t = Trie()
t.insert("a")
t.insert("a")
assert t.search("a") is True
assert t.starts_with("a") is True
assert t.search("aa") is False

# shared prefixes and single chars
t = Trie()
for w in ["car", "card", "care", "cat", "dog"]:
    t.insert(w)
assert t.search("car") and t.search("card") and t.search("care") and t.search("cat")
assert not t.search("ca")
assert t.starts_with("ca") and t.starts_with("car") and t.starts_with("d")
assert not t.search("cart") and not t.starts_with("cart")
assert not t.search("do") and t.starts_with("do")
print("ok")
