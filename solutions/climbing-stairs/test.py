from solution import climb_stairs

assert climb_stairs(1) == 1  # smallest input
assert climb_stairs(2) == 2
assert climb_stairs(3) == 3
assert climb_stairs(4) == 5
assert climb_stairs(5) == 8
assert climb_stairs(10) == 89
assert climb_stairs(45) == 1836311903  # largest allowed n, fits in 32 bits
print("ok")
