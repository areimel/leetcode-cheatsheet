# Serialize and Deserialize Binary Tree: storylines

Picked: **A**. Seal 文 means "text, writing": the tree becomes a written string and is read back.
Example is the article's tree `[1, 2, 3, null, null, 4, 5]` -> `"1,2,#,#,3,4,#,#,5,#,#"` (11 tokens, shown wrapped on two rows).

- **A. Ambiguous values, so mark the nulls** (picked). Hook: tree plus its string; values alone are ambiguous (the article's framing, no invented brute force). I: preorder with `#` for each missing child. II: write the 11 tokens, then read them back in the same order. III: no delimiter, so `1,23` and `12,3` collide. Recap: three rows plus time and space.
- **B. Message in a bottle.** The string is a letter sent across; the tree must survive the trip. Pretty, but the metaphor is not in the article.
- **C. Two functions, one rhythm.** Show serialize and deserialize as mirror recursions. Rejected: code-heavy; the video should show tokens, not source.

## Hand trace

Tree: 1 (left 2, right 3); 3 has left 4, right 5. Leaves 2, 4, 5.

serialize (`dfs`, appends to `out`):
1. dfs(1): out = [1]
2. dfs(2): [1,2]; dfs(None) -> #; dfs(None) -> #: [1,2,#,#]
3. dfs(3): [1,2,#,#,3]
4. dfs(4): [..,4,#,#] = [1,2,#,#,3,4,#,#]
5. dfs(5): [..,5,#,#] = [1,2,#,#,3,4,#,#,5,#,#]
6. join: `1,2,#,#,3,4,#,#,5,#,#` (11 tokens: 5 nodes + 6 nulls)

deserialize (`build`, shared iterator over the tokens):
1. build -> token 1: node 1; left = build
2. token 2: node 2; left = build -> token # -> None; right = build -> token # -> None; return node 2
3. node 1 right = build -> token 3: node 3; left = build
4. token 4: node 4; left -> #, right -> #; return 4
5. node 3 right = build -> token 5: node 5; left -> #, right -> #; return 5
6. return node 3, then node 1. All 11 tokens consumed. Result: the same tree `[1,2,3,null,null,4,5]`.

Trap (article): without a separator `1,23` and `12,3` are indistinguishable (tokens 1 and 23 versus 12 and 3).
