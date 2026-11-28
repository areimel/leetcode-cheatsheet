# @start
def climb_stairs(n: int) -> int:
    prev, cur = 1, 1  # ways to reach step 0 and step 1
    for _ in range(2, n + 1):
        prev, cur = cur, prev + cur
    return cur
# @end
