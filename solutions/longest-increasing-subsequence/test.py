from solution import length_of_lis

assert length_of_lis([10, 9, 2, 5, 3, 7, 101, 18]) == 4  # 2, 3, 7, 18
assert length_of_lis([0, 1, 0, 3, 2, 3]) == 4
assert length_of_lis([7, 7, 7, 7, 7]) == 1  # duplicates: strictly increasing
assert length_of_lis([1]) == 1
assert length_of_lis([5, 4, 3, 2, 1]) == 1  # decreasing
assert length_of_lis([1, 2, 3, 4, 5]) == 5  # already increasing
assert length_of_lis([1, 3, 3, 4]) == 3  # equal neighbours not both counted
assert length_of_lis([-2, -1, -3, 0]) == 3  # negatives
assert length_of_lis([4, 10, 4, 3, 8, 9]) == 3
print("ok")
