# @start
def length_of_longest_substring(s: str) -> int:
    last_seen = {}  # char -> index of its latest occurrence
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if last_seen.get(ch, -1) >= left:  # duplicate inside the window
            left = last_seen[ch] + 1       # jump just past it
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best
# @end
