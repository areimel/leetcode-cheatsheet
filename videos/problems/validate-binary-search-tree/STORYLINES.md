# Validate Binary Search Tree: storylines

Picked: **A**. Seal 界 means "boundary": every node lives inside a low/high boundary carried
down from its ancestors. Walk example is the article's own `[5, 1, 4, null, null, 3, 6]` (false).
The watch-out reuses the article's deep violation `[10, 5, 15, null, null, 6, 20]`.

- **A. Carry the range** (picked). Hook: whole tree, the tempting parent-only check. I: `(low, high)` goes down, left sets high, right sets low. II: walk `[5, 1, 4, ...]`, 1 fits, 4 fails, false. III: the 10/5/15/6/20 tree passes every parent check but 6 is outside (10, 15). Recap: three rows plus time and space.
- **B. Inorder must increase.** Walk the tree in order and check strictly increasing. Rejected: the article only mentions it as an alternative; the shown solution carries bounds.
- **C. Two checkers race.** Parent-only checker vs range checker on the same tree. Rejected: needs a second picture and an invented framing; the article just says the local check is wrong.

## Hand trace

`is_valid_bst([5,1,4,null,null,3,6])`, `check(node, low, high)`, start `(-inf, inf)`:

1. check(5, -inf, inf): -inf < 5 < inf ok. Go left, then right (only if left is True).
2. check(1, -inf, 5): -inf < 1 < 5 ok. Children None -> True, True. Returns True.
3. check(4, 5, inf): 5 < 4 is false -> returns False. Children 3 and 6 are never visited.
4. check(5): True and False = False.

Final answer: false.

III tree `[10,5,15,null,null,6,20]`: parent pairs 10-5 (5<10), 10-15 (15>10), 15-6 (6<15), 15-20 (20>15) all pass.
Bounds: check(10,-inf,inf) ok; check(15,10,inf) ok (right: low=10); check(6,10,15): 10<6 false -> False. Answer false.

## Builder notes

Hook frame 0: whole `[5,1,4,null,null,3,6]` drawn. The local check would actually catch 4 < 5 here, so in
the hook only tick edge 5-1 then a "?" on 4; do not claim the local check passes this tree.
Recap pictures show only correct states: rows are range (low, high) tag, "4 vs (5, inf)" no strike, mini (10, 15) tag.
