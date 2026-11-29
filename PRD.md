# PRD — LeetCode Study Guide

Date: 2026-11-28 · Owner: Alec · Status: approved, in build

## Why

Alec has a software developer interview days away and needs to do well in the technical
round. He needs one place to review the most commonly asked LeetCode problems quickly,
understand the pattern behind each, and track what he has covered. Time spent fixing the
tool is time not spent studying, so the result must work on first run.

## Who it's for

One user, studying locally on his own machine. No hosting, accounts or sharing.

## Goals

1. 50 of the most commonly asked problems, each a short article: the problem, the key
   insight, the solution, complexity, common mistakes, and 2-3 variations.
2. Organized by pattern, so an unfamiliar problem can be matched to a known approach.
3. Solutions in Python, TypeScript and Java, every one run against tests.
4. Fast to scan: quick-review depth, consistent layout on every page.
5. Solutions hidden until revealed, so each page can be used for self-testing.
6. Progress tracking (todo / done / needs review) saved in the browser.
7. A one-page pattern cheatsheet and a Big-O reference.
8. A fully working MVP by the end of the build session.

## Non-goals

- Running or submitting code in the browser.
- Deep-dive tutorials, step-by-step traces, or full code for variations.
- Deployment, accounts, sync across devices, spaced repetition.
- More than 50 problems (easy to add later; see README).

## Anti-goals (would make this a failure even if it "works")

- A solution or complexity claim that is wrong.
- Pages that differ in structure, so the reader has to re-orient on each one.
- LeetCode's problem text copied verbatim.
- Anything fragile that could break the site during study week.

## Decisions

| Topic | Decision | Decided by |
|---|---|---|
| Framework | Astro Starlight starter | Alec |
| Languages | Python, TypeScript, Java, in tabs; choice remembered across pages | Alec |
| Organization | By pattern, 14 groups, each with a recognition guide | Alec |
| Depth | Quick review; variations as short summaries with the trick | Alec |
| Extras | Hidden solutions, progress tracking, pattern cheatsheet, Big-O page | Alec |
| Article format | MDX with one `<Solution />` tag; code in tested source files | Alec |
| Java testing | OpenJDK 21 installed, Java solutions are tested | Alec |
| Problem text | Paraphrased, linked to the original | Claude |
| Selection rule | Problems that recur across "most asked" rankings and Blind 75 / NeetCode 150 | Claude |
| Test tooling | No test framework: plain asserts, Node type stripping, `javac` | Claude |

## Approaches considered

1. **MDX + tested source files (chosen).** Code lives once in `solutions/`, is tested,
   and is pulled into the page. What's shown is exactly what passed.
2. **Plain Markdown with pasted code.** Simplest, but no tabs and the shown code can
   drift from anything tested.
3. **Plain Markdown + custom remark plugin for tabs.** Keeps `.md` but adds a custom
   build plugin, the most likely thing to break.

## Selection method

Published frequency rankings disagree with each other and don't state their methods, so
no single ranking is trusted. The 50 are problems that recur across several 2026
"most asked" lists and the long-standing curated sets (Blind 75, NeetCode 150), spread
across patterns so each major technique is covered.

## The 50 problems

| Pattern (folder) | Problems (LeetCode #) |
|---|---|
| Arrays & Hashing (`arrays-hashing`) | Two Sum (1), Group Anagrams (49), Top K Frequent Elements (347), Product of Array Except Self (238), Longest Consecutive Sequence (128) |
| Two Pointers (`two-pointers`) | Valid Palindrome (125), 3Sum (15), Container With Most Water (11), Trapping Rain Water (42) |
| Sliding Window (`sliding-window`) | Best Time to Buy and Sell Stock (121), Longest Substring Without Repeating Characters (3), Minimum Window Substring (76) |
| Stack (`stack`) | Valid Parentheses (20), Min Stack (155), Daily Temperatures (739) |
| Binary Search (`binary-search`) | Binary Search (704), Search in Rotated Sorted Array (33) |
| Linked List (`linked-list`) | Reverse Linked List (206), Merge Two Sorted Lists (21), Linked List Cycle (141), Remove Nth Node From End of List (19), LRU Cache (146) |
| Trees (`trees`) | Invert Binary Tree (226), Maximum Depth of Binary Tree (104), Binary Tree Level Order Traversal (102), Validate Binary Search Tree (98), Lowest Common Ancestor of a Binary Tree (236), Serialize and Deserialize Binary Tree (297) |
| Heap (`heap`) | Kth Largest Element in an Array (215), Merge k Sorted Lists (23), Find Median from Data Stream (295) |
| Backtracking (`backtracking`) | Subsets (78), Combination Sum (39), Permutations (46), Word Search (79) |
| Graphs (`graphs`) | Number of Islands (200), Clone Graph (133), Course Schedule (207), Rotting Oranges (994) |
| Tries (`tries`) | Implement Trie (208) |
| 1-D Dynamic Programming (`dp-1d`) | Climbing Stairs (70), House Robber (198), Coin Change (322), Longest Increasing Subsequence (300), Word Break (139), Maximum Subarray (53) |
| 2-D Dynamic Programming (`dp-2d`) | Unique Paths (62), Longest Common Subsequence (1143) |
| Intervals (`intervals`) | Merge Intervals (56), Meeting Rooms II (253, premium) |

## Done means

- `npm run verify`: all 150 solutions pass.
- `npm run check-content`: 50 complete articles.
- `npm run build`: clean.
- In the browser: reveal works, language choice sticks across pages, progress survives a
  reload and shows on the home page, search finds problems, both reference pages render.
