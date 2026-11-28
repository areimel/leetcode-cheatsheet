from solution import coin_change

assert coin_change([1, 2, 5], 11) == 3  # 5 + 5 + 1
assert coin_change([2], 3) == -1  # unreachable
assert coin_change([1], 0) == 0  # amount 0 needs no coins
assert coin_change([2], 0) == 0
assert coin_change([1, 3, 4], 6) == 2  # 3 + 3; greedy (4 + 1 + 1) gives 3
assert coin_change([5, 10], 3) == -1  # every coin larger than amount
assert coin_change([186, 419, 83, 408], 6249) == 20
assert coin_change([2, 5], 7) == 2
print("ok")
