from solution import can_finish

assert can_finish(2, [[1, 0]]) is True
assert can_finish(2, [[1, 0], [0, 1]]) is False  # two-course cycle
assert can_finish(1, [[0, 0]]) is False  # self-dependency
assert can_finish(1, []) is True  # single course
assert can_finish(5, []) is True  # no prerequisites at all
assert can_finish(4, [[1, 0], [3, 2], [2, 3]]) is False  # cycle hiding in a disconnected part
assert can_finish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]) is True  # diamond, not a cycle
assert can_finish(3, [[1, 0], [2, 1], [0, 2]]) is False  # three-course cycle
assert can_finish(4, [[1, 0], [2, 1]]) is True  # chain plus an isolated course
assert can_finish(3, [[1, 0], [1, 0]]) is True  # duplicate edge
print("ok")
