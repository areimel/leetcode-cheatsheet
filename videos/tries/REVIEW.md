# Tries: review

- **Calls made:** storyline A (see STORYLINES.md); seal 字; voice `bm_george`. Captions are the spoken lines except in the recap, where the rows print the words.
- **Letter speech:** `say` spells "da" as "dee ay" (hook L0) and "ca" as "see ay" (flag L2). Lead: please listen to both; if the voice misreads them, adjust `say` and re-run `voice`.
- **Word-end rings:** `LC.trie` always draws them. Hook/paths/prefix hide them with a scene rule (`.lc-node--end::after { opacity: 0 }`). Flag and recap drive `opacity` and `scale` through the CSS variables `--ring` and `--rs`, which GSAP tweens on the node. Kit need: an `ends: false` option on `LC.trie` (and a ring reveal helper).
- **Local pieces:** teal edge copies (clones of the kit edge, drawn over the ink one); the dashed ghost node "a" and its dashed edge in prefix. A `LC.ghost` piece or a teal edge helper would be reusable.
- **Facts checked:** 9 letter nodes; d's only child is o; search("ca") false, startsWith("ca") true. Matches the article.
- **Measured:** `check` 0 errors; remaining warnings are `outside_safe_zone` (card, title, and right-edge dog branch), kept on purpose. Film is 53.3 s (under the 56 s limit; no pauses trimmed). Poster set to 25 s (prefix: token on a, "true").
- **Looked at:** beats sheet and QA frames at 0.1, 6.3, 17.6, 25.5, 29.5, 41.8/47.5, 53.2 s. The final token-size change in the recap (56 to 30) was not re-snapped.
- **Weakest shot:** recap rows: the three mini tries are small and the middle one is crowded; the full trie at the end leaves the lower half empty above the scenery.
