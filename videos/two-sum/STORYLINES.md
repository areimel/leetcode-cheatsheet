# Two Sum: storylines

Picked: **A**. The overview video (`videos/arrays-hashing/`) already walks `[3, 2, 4]`, target 6 with a
key / ask / record framing and seal 鍵. This film takes the article's own numbers, reordered to
`nums = [11, 15, 2, 7]`, `target = 9` (answer `[2, 3]`), so brute force finds its pair last and the
cost is visible. The trap uses a different input, `[3, 5, 1]`, target 6. Seal 補 means "complement,
to make up for": the partner is `target - num`.

- **A. Six pairs versus one pass** (built). Hook: brute force draws all six pairs and the answer is the sixth. I: every number has one known partner. II: one pass, ask then record, ending on `[2, 3]`. III: store-first makes a number pair with itself. Recap: three rows plus time and space.
- **B. The detective's notebook.** Each number is a suspect looking for its partner; the map is the notebook of who has been seen. Charming, but the metaphor needs words the article never uses.
- **C. Sorted two pointers instead.** Contrast hash map with sorting plus two pointers. Rejected: the article says sorting destroys indices, and the pointer version is a variation, not this problem.
