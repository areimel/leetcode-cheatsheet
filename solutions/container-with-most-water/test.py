from solution import max_area

assert max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]) == 49
assert max_area([1, 1]) == 1
assert max_area([0, 0]) == 0  # zero heights
assert max_area([4, 3, 2, 1, 4]) == 16  # best pair is the two ends
assert max_area([1, 2, 1]) == 2
assert max_area([1, 2, 4, 3]) == 4  # best pair is in the middle
assert max_area([5, 5, 5, 5]) == 15  # ties
assert max_area([2, 3, 4, 5, 18, 17, 6]) == 17
print("ok")
