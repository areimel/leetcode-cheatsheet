# @start
from collections import Counter


def min_window(s: str, t: str) -> str:
    need = Counter(t)          # how many of each char the window must contain
    missing = len(t)           # how many required chars are still uncovered
    best_start, best_len = 0, float("inf")
    left = 0
    for right, ch in enumerate(s):
        if need[ch] > 0:       # this char was still needed
            missing -= 1
        need[ch] -= 1          # may go negative: surplus copy
        if missing == 0:       # window is valid: shrink from the left
            while need[s[left]] < 0:  # leftmost char is surplus
                need[s[left]] += 1
                left += 1
            if right - left + 1 < best_len:
                best_start, best_len = left, right - left + 1
            need[s[left]] += 1  # drop a required char; window is invalid again
            missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]
# @end
