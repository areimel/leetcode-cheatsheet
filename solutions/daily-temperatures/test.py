from solution import daily_temperatures

assert daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]
assert daily_temperatures([30, 40, 50, 60]) == [1, 1, 1, 0]
assert daily_temperatures([30, 60, 90]) == [1, 1, 0]
assert daily_temperatures([90, 80, 70]) == [0, 0, 0]  # strictly decreasing
assert daily_temperatures([50, 50, 50]) == [0, 0, 0]  # equal is not warmer
assert daily_temperatures([60, 50, 50, 70]) == [3, 2, 1, 0]  # equal temps both wait
assert daily_temperatures([55]) == [0]
assert daily_temperatures([]) == []
print("ok")
