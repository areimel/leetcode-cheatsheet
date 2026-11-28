from solution import product_except_self

assert product_except_self([1, 2, 3, 4]) == [24, 12, 8, 6]
assert product_except_self([-1, 1, 0, -3, 3]) == [0, 0, 9, 0, 0]  # one zero
assert product_except_self([0, 0, 2]) == [0, 0, 0]  # two zeros
assert product_except_self([2, 3]) == [3, 2]  # minimum length
assert product_except_self([-2, -3, 4]) == [-12, -8, 6]  # negatives
assert product_except_self([1, 1, 1]) == [1, 1, 1]
assert product_except_self([0, 4, 5]) == [20, 0, 0]  # zero at the front
print("ok")
