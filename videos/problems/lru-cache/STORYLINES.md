# LRU Cache: storylines

Picked: **A**. Seal 古 means "old": the oldest (least recently used) entry is the one that gets evicted.
Example is the article's own: capacity 2, `put(1,1) put(2,2) get(1)->1 put(3,3) get(2)->-1`. At most
two live nodes plus head/tail sentinels (and node 3 for one beat), so it fits on screen.

- **A. Two needs pull apart** (picked). Hook: the article's framing: a map finds keys but can't order them; a list orders but can't find. I: list newest-first plus key-to-node map. II: walk the five operations. III: store the key in each node so eviction can delete the map entry.
- **B. Pointer surgery.** Spend chapter II on `_unlink` / `_push_front` pointer order. Accurate, but too fine-grained for 45 s and hard to read on screen.
- **C. OrderedDict shortcut.** Lead with the built-in. Rejected: the article says to mention it, but expects the hand-built version.

## Hand trace (capacity 2, solution.py)
Start: H <-> T, map {}.
1. put(1,1): new node 1, push front: H,1,T. map {1}. size 1.
2. put(2,2): push front: H,2,1,T. map {1,2}. size 2, no eviction.
3. get(1): in map; unlink 1 -> H,2,T; push front -> H,1,2,T. returns 1.
4. put(3,3): push front: H,3,1,2,T; size 3 > 2. lru = T.prev = node 2; unlink -> H,3,1,T; del map[2]. map {1,3}.
5. get(2): 2 not in map -> returns -1, list untouched (H,3,1,T).
Final answers: get(1)=1, get(2)=-1.
