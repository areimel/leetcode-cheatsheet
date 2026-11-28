from solution import max_profit

assert max_profit([7, 1, 5, 3, 6, 4]) == 5
assert max_profit([7, 6, 4, 3, 1]) == 0  # only falls: don't trade
assert max_profit([5]) == 0  # single day
assert max_profit([2, 4, 1]) == 2  # the later low can't be used to sell earlier
assert max_profit([3, 3, 3]) == 0  # flat
assert max_profit([2, 1, 2, 0, 1]) == 1
assert max_profit([1, 10000]) == 9999
print("ok")
