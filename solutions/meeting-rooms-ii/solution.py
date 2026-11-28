# @start
def min_meeting_rooms(intervals: list[list[int]]) -> int:
    starts = sorted(s for s, _ in intervals)
    ends = sorted(e for _, e in intervals)
    rooms = 0
    e = 0  # earliest end time not yet "freed"
    for start in starts:
        if start < ends[e]:
            rooms += 1  # nobody has finished yet: need a new room
        else:
            e += 1  # someone finished by now: reuse their room
    return rooms
# @end
