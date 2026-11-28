# @start
def merge(intervals: list[list[int]]) -> list[list[int]]:
    merged = []
    for start, end in sorted(intervals):  # sort by start (on a copy)
        if merged and start <= merged[-1][1]:  # overlaps or touches the last one
            merged[-1][1] = max(merged[-1][1], end)  # extend; it may be contained
        else:
            merged.append([start, end])
    return merged
# @end
