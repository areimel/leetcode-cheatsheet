# @start
def unique_paths(m: int, n: int) -> int:
    row = [1] * n  # first row: one way to reach each cell
    for _ in range(1, m):
        for j in range(1, n):
            row[j] += row[j - 1]  # row[j] is "from above", row[j-1] is "from left"
    return row[-1]
# @end
