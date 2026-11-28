from ds import build_list, list_to_array
from solution import merge_k_lists


def merge(arrays):
    return list_to_array(merge_k_lists([build_list(a) for a in arrays]))


assert merge([[1, 4, 5], [1, 3, 4], [2, 6]]) == [1, 1, 2, 3, 4, 4, 5, 6]
assert merge([]) == []  # no lists at all
assert merge([[]]) == []  # one empty list
assert merge([[], [], []]) == []
assert merge([[], [1], [], [0, 2]]) == [0, 1, 2]  # empty lists mixed in
assert merge([[-3, -1], [-2, -2, 5], [-3]]) == [-3, -3, -2, -2, -1, 5]  # negatives, duplicates
assert merge([[2, 2, 2], [2, 2]]) == [2, 2, 2, 2, 2]  # all equal values
assert merge([[1, 2, 3]]) == [1, 2, 3]  # single list
assert merge([[5], [1], [4], [2], [3]]) == [1, 2, 3, 4, 5]
print("ok")
