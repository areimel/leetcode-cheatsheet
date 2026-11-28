from solution import trap

assert trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) == 6
assert trap([4, 2, 0, 3, 2, 5]) == 9
assert trap([]) == 0
assert trap([5]) == 0
assert trap([3, 3]) == 0
assert trap([1, 2, 3, 4, 5]) == 0  # ascending: nothing holds water
assert trap([5, 4, 3, 2, 1]) == 0  # descending
assert trap([5, 0, 5]) == 5
assert trap([2, 0, 2]) == 2
assert trap([3, 0, 0, 2, 0, 4]) == 10
print("ok")
