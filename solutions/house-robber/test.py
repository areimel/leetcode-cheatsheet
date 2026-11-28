from solution import rob

assert rob([1, 2, 3, 1]) == 4  # houses 0 and 2
assert rob([2, 7, 9, 3, 1]) == 12  # houses 0, 2, 4
assert rob([5]) == 5  # single house
assert rob([2, 1]) == 2  # two houses: take the larger
assert rob([2, 1, 1, 2]) == 4  # greedy "take the biggest" would fail; skip two in a row
assert rob([0, 0, 0]) == 0  # all zeros
assert rob([100, 1, 1, 100]) == 200
print("ok")
