# @start
def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}  # closer -> its opener
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack  # leftover openers mean unmatched
# @end
