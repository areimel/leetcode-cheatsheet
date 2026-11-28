from solution import num_islands


def g(rows):
    """Fresh grid from strings, since the solution mutates its input."""
    return [list(row) for row in rows]


assert num_islands(g(["11110", "11010", "11000", "00000"])) == 1
assert num_islands(g(["11000", "11000", "00100", "00011"])) == 3
assert num_islands(g([])) == 0  # empty grid
assert num_islands(g([""])) == 0  # one empty row
assert num_islands(g(["0"])) == 0  # all water
assert num_islands(g(["1"])) == 1  # single land cell
assert num_islands(g(["111", "111", "111"])) == 1  # all land
assert num_islands(g(["101", "010", "101"])) == 5  # diagonals do not connect
assert num_islands(g(["10101"])) == 3  # single row
assert num_islands(g(["1", "0", "1"])) == 2  # single column
assert num_islands(g(["111", "010", "111"])) == 1  # snake-ish shape joined through the middle
print("ok")
