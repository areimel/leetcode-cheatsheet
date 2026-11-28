from solution import three_sum


def norm(triplets):
    return sorted(sorted(t) for t in triplets)


assert norm(three_sum([-1, 0, 1, 2, -1, -4])) == [[-1, -1, 2], [-1, 0, 1]]
assert norm(three_sum([0, 1, 1])) == []
assert norm(three_sum([0, 0, 0])) == [[0, 0, 0]]
assert norm(three_sum([0, 0, 0, 0, 0])) == [[0, 0, 0]]  # many duplicates, one triplet
assert norm(three_sum([])) == []
assert norm(three_sum([1, 2])) == []
assert norm(three_sum([-2, 0, 1, 1, 2])) == [[-2, 0, 2], [-2, 1, 1]]
assert norm(three_sum([-2, -2, 0, 0, 2, 2])) == [[-2, 0, 2]]  # duplicates must not repeat triplets
assert norm(three_sum([1, 2, 3])) == []  # all positive
assert norm(three_sum([-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6])) == [
    [-4, -2, 6], [-4, 0, 4], [-4, 1, 3], [-4, 2, 2], [-2, -2, 4], [-2, 0, 2]
]
nums = [3, -1, 0, 1]
three_sum(nums)
assert nums == [3, -1, 0, 1]  # input not mutated
print("ok")
