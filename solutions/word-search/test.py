from solution import exist

grid = [list("ABCE"), list("SFCS"), list("ADEE")]
assert exist(grid, "ABCCED") is True
assert exist(grid, "SEE") is True
assert exist(grid, "ABCB") is False  # would need to reuse the B
assert grid == [list("ABCE"), list("SFCS"), list("ADEE")]  # board restored
assert exist([["A"]], "A") is True  # single cell
assert exist([["A"]], "AA") is False  # word longer than board
assert exist([list("AB")], "BA") is True  # single row, backwards
assert exist([list("AAAA")], "AAAAA") is False  # all same letter, too long
# first branch from the A fails and must be undone before the second succeeds
assert exist([list("ABA"), list("DCB")], "ABCD") is True
assert exist([list("CAA"), list("AAA"), list("BCD")], "AAB") is True
assert exist([list("ab"), list("cd")], "acdb") is True  # a loop around the 2x2
assert exist([list("ab"), list("cd")], "abdc") is True
assert exist([list("ab"), list("cd")], "adbc") is False  # diagonal moves are not allowed
print("ok")
