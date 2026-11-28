from ds import build_list, list_to_array
from solution import reverse_list

assert list_to_array(reverse_list(build_list([1, 2, 3, 4, 5]))) == [5, 4, 3, 2, 1]
assert list_to_array(reverse_list(build_list([1, 2]))) == [2, 1]
assert list_to_array(reverse_list(build_list([7]))) == [7]  # single node
assert reverse_list(build_list([])) is None  # empty list
assert list_to_array(reverse_list(build_list([1, 1, 2, -3]))) == [-3, 2, 1, 1]  # duplicates, negatives
print("ok")
