from ds import build_list, list_to_array
from solution import merge_two_lists


def merged(a, b):
    return list_to_array(merge_two_lists(build_list(a), build_list(b)))


assert merged([1, 2, 4], [1, 3, 4]) == [1, 1, 2, 3, 4, 4]
assert merged([], []) == []  # both empty
assert merged([], [0]) == [0]  # one empty
assert merged([5], []) == [5]
assert merged([1, 2, 3], [4, 5, 6]) == [1, 2, 3, 4, 5, 6]  # one list exhausted first
assert merged([4, 5, 6], [1, 2, 3]) == [1, 2, 3, 4, 5, 6]
assert merged([-3, -1, 2], [-2, 2, 2]) == [-3, -2, -1, 2, 2, 2]  # negatives, duplicates
print("ok")
