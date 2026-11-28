from solution import search

assert search([4, 5, 6, 7, 0, 1, 2], 0) == 4
assert search([4, 5, 6, 7, 0, 1, 2], 3) == -1  # absent
assert search([1], 0) == -1  # single element, absent
assert search([1], 1) == 0  # single element, found
assert search([3, 1], 1) == 1  # two elements, rotated
assert search([3, 1], 3) == 0
assert search([1, 3], 3) == 1  # two elements, not rotated
assert search([5, 1, 3], 5) == 0
assert search([], 1) == -1
# exhaustive: every size, every rotation offset, every target (present and absent)
for n in range(1, 10):
    base = [2 * i for i in range(n)]
    for k in range(n):
        arr = base[k:] + base[:k]
        for t in range(-2, 2 * n + 2):
            expected = arr.index(t) if t in arr else -1
            assert search(arr, t) == expected, (arr, t)
print("ok")
