from solution import min_meeting_rooms

assert min_meeting_rooms([[0, 30], [5, 10], [15, 20]]) == 2
assert min_meeting_rooms([[7, 10], [2, 4]]) == 1  # unsorted, no overlap
assert min_meeting_rooms([[1, 5], [5, 10]]) == 1  # end == start shares a room
assert min_meeting_rooms([]) == 0  # no meetings
assert min_meeting_rooms([[3, 8]]) == 1  # single meeting
assert min_meeting_rooms([[1, 5], [2, 6], [3, 7]]) == 3  # all overlap
assert min_meeting_rooms([[1, 4], [2, 3], [3, 6], [4, 7]]) == 2  # touching ends mixed with overlap
assert min_meeting_rooms([[1, 10], [2, 3], [4, 5], [6, 7]]) == 2  # one long meeting
print("ok")
