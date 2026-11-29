# Group Anagrams: storylines

Picked: **A**. One input from the article, `["eat", "tea", "tan", "ate", "nat", "bat"]`, answer
`[["eat","tea","ate"],["tan","nat"],["bat"]]`. Seal 組 means "group / set": the whole problem is
putting words into groups. (Arrays & Hashing uses 鍵 "key"; Two Sum should not reuse 組.)

- **A. Give every word a key** (built). Hook: comparing every pair wastes n squared work. I: anagrams share one key (sorted letters or counts). II: walk the six words into a map from count key to group. III: a list can't be a key, and unseparated counts collide.
- **B. Sorted letters first.** Walk the example with the sorted key (`eat` becomes `aet`) because it reads at a glance, then mention counts as the faster key. Easier picture, but the article codes the count key, so the shown steps would not match the code.
- **C. Brute force vs map, side by side.** Walk the pairs on one side (15 comparisons for 6 words) and the map on the other. Makes the cost vivid but crowds the frame and spends the walk chapter on the wasteful way.
