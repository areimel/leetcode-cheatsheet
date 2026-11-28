from ds import build_list, list_to_array
from solution import remove_nth_from_end


def removed(values, n):
    return list_to_array(remove_nth_from_end(build_list(values), n))


assert removed([1, 2, 3, 4, 5], 2) == [1, 2, 3, 5]
assert removed([1], 1) == []  # only node
assert removed([1, 2], 1) == [1]  # remove tail
assert removed([1, 2], 2) == [2]  # remove head
assert removed([1, 2, 3, 4, 5], 5) == [2, 3, 4, 5]  # n == length
assert removed([1, 2, 3, 4, 5], 1) == [1, 2, 3, 4]
assert removed([7, 7, 7], 2) == [7, 7]  # duplicates
print("ok")
