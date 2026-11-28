from solution import search

assert search([-1, 0, 3, 5, 9, 12], 9) == 4
assert search([-1, 0, 3, 5, 9, 12], 2) == -1  # absent, between values
assert search([5], 5) == 0  # single element, found
assert search([5], 4) == -1  # single element, absent
assert search([], 1) == -1  # empty
assert search([1, 3], 1) == 0  # two elements, first
assert search([1, 3], 3) == 1  # two elements, last
assert search([1, 3], 2) == -1
assert search([-1, 0, 3, 5, 9, 12], -5) == -1  # below the minimum
assert search([-1, 0, 3, 5, 9, 12], 13) == -1  # above the maximum
# exhaustive: every size, every present value and every gap
for n in range(0, 12):
    arr = [2 * i - 7 for i in range(n)]
    for t in range(-12, 20):
        expected = arr.index(t) if t in arr else -1
        assert search(arr, t) == expected, (arr, t)
print("ok")
