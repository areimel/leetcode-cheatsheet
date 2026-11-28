from solution import MedianFinder


def medians(nums):
    m, out = MedianFinder(), []
    for n in nums:
        m.add_num(n)
        out.append(m.find_median())
    return out


assert medians([1, 2, 3]) == [1, 1.5, 2]  # LeetCode example
assert medians([5]) == [5]  # single element
assert medians([2, 2, 2, 2]) == [2, 2, 2, 2]  # duplicates
assert medians([-1, -2, -3, -4, -5]) == [-1, -1.5, -2, -2.5, -3]  # negatives, descending
assert medians([5, 4, 3, 2, 1]) == [5, 4.5, 4, 3.5, 3]  # descending input
assert medians([6, 10, 2, 6, 5, 0, 6, 3, 1, 0, 0]) == [6, 8, 6, 6, 6, 5.5, 6, 5.5, 5, 4, 3]  # mixed
assert medians([0, 0]) == [0, 0]
assert medians([2147483647, 2147483647]) == [2147483647, 2147483647]  # sum would overflow 32 bits
m = MedianFinder()  # median reads must not change state
m.add_num(1)
m.add_num(3)
assert m.find_median() == 2 and m.find_median() == 2
print("ok")
