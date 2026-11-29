# Heap: storylines

Picked: **A**. All three use the kit's woodblock look. Seal 山 ("mountain", a heap with its peak on top).
Worked example: the Kth Largest article's `nums = [3, 2, 3, 1, 2, 4, 5, 5, 6]`, `k = 4` → 4, run
through the overview's "top k" template (push, and pop when the heap holds more than k).

- **A. Keep only four** (picked). Hook: sorting orders all nine numbers to read one. Three cards: a min-heap keeps the smallest on top (push the first four), cap it at k (a fifth arrives, pop the smallest, then fast-forward the rest), read the root (it is the 4th largest; O(n log k) not O(n log n); flip to a max-heap for k smallest). One input, one heap, start to finish.
- **B. Three jobs for one heap.** One chapter per template: top k, k-way merge (`[1->4->5, 1->3->4, 2->6]`), two heaps for the median (`add 1, 2, 3`). Covers the whole page, but three inputs and no example that travels; reads as a tour.
- **C. The bouncer.** A heap as a door with room for four: each new number shows up, the weakest inside is thrown out. Vivid, but the metaphor would compete with the tree picture the reader needs for the interview.
