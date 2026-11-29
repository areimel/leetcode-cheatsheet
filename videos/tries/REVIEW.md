# Tries: review

- **Calls made:** storyline A (see STORYLINES.md); seal 字; voice `bm_george`. Captions are the spoken lines except in the recap, where the rows print the words.
- **Letter speech:** `say` spells "da" as "dee ay" (hook L0) and "ca" as "see ay" (flag L2). Lead: please listen to both; if the voice misreads them, adjust `say` and re-run `voice`.
- **Shared setup:** `lib.js` (`LC.tries`) holds the word list, the trie (same size and place each chapter, rings hidden), query labels, true/false stamps and the token. Rings use the kit's `ends: false` and `LC.trieEnd`; no local ring CSS. Only the dashed ghost node and teal edge copies stay local to prefix.
- **Facts checked:** 9 letter nodes; d's only child is o; search("ca") false, startsWith("ca") true. Matches the article.
- **Measured:** `check` 0 errors; remaining warnings are `outside_safe_zone` (card, title, and right-edge dog branch), kept on purpose. Film is 53.3 s (under the 56 s limit; no pauses trimmed). Poster set to 25 s (prefix: token on a, "true").
- **Looked at:** beats sheet and QA frames at 0.1, 6.3, 17.6, 25.5, 29.5, 41.8/47.5, 53.2 s. The final token-size change in the recap (56 to 30) was not re-snapped.
- **Polish pass:** recap minis (size 64, no root dot) and a full trie (size 90, gap 150) filling to y ~1170; re-snapped, beats and phone sheets read.
- **Weakest shot (before polish; recap minis are now larger but still small against the frame):** recap rows: the three mini tries are small and the middle one is crowded; the full trie at the end leaves the lower half empty above the scenery.
