from solution import max_sub_array

assert max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6  # [4, -1, 2, 1]
assert max_sub_array([1]) == 1  # single element
assert max_sub_array([5, 4, -1, 7, 8]) == 23  # whole array
assert max_sub_array([-3, -1, -2]) == -1  # all negative: best is the largest single element
assert max_sub_array([-5]) == -5  # single negative
assert max_sub_array([-2, -1]) == -1
assert max_sub_array([0, 0, 0]) == 0
assert max_sub_array([8, -19, 5, -4, 20]) == 21  # restart after a big dip: [5, -4, 20]
print("ok")
