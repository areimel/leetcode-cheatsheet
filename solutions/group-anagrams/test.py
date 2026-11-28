from solution import group_anagrams


def norm(groups):
    return sorted(sorted(g) for g in groups)


assert norm(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])) == [
    ["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
assert norm(group_anagrams([""])) == [[""]]  # empty string
assert norm(group_anagrams(["a"])) == [["a"]]  # single word
assert norm(group_anagrams(["", ""])) == [["", ""]]  # duplicate empties
assert norm(group_anagrams(["ab", "ab", "ba"])) == [["ab", "ab", "ba"]]  # duplicates
assert norm(group_anagrams(["abc", "abd", "aab", "aba"])) == [["aab", "aba"], ["abc"], ["abd"]]  # near misses
assert group_anagrams([]) == []
print("ok")
