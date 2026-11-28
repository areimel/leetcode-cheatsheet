# @start
def max_area(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        best = max(best, min(height[left], height[right]) * (right - left))
        # The shorter wall limits the area, so only moving it can help.
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best
# @end
