---
title: Arrays & Hashing
description: Trade memory for speed by remembering what you have seen in a hash map or set.
sidebar:
  label: Overview
  order: 0
---

The most common pattern in interviews. A hash map or set gives O(1) lookups, which
usually turns an O(n²) "compare everything with everything" loop into a single pass.

## When to reach for it

- You need to know **"have I seen this before?"** or **"how many times?"**
- The brute force is a nested loop looking for a matching partner.
- You need to **group** items that share some property (same letters, same remainder).
- Order doesn't matter, or the input is unsorted and you can't afford to sort.
- The problem asks for O(n) time and says nothing about O(1) space.

## Template

```python
seen = {}                      # or set(), or collections.Counter()
for i, item in enumerate(items):
    key = make_key(item)       # the property that defines "a match"
    if key in seen:            # 1. ask about the past
        use(seen[key], i)
    seen[key] = i              # 2. record the present
```

The whole skill is choosing the key: the complement (`target - num`), the sorted
letters of a word, a running prefix sum.

## Problems in this guide

- [Two Sum](./two-sum/) — look up each number's partner in a map
- [Group Anagrams](./group-anagrams/) — a canonical key puts anagrams in one bucket
- [Top K Frequent Elements](./top-k-frequent-elements/) — count, then bucket by frequency
- [Product of Array Except Self](./product-of-array-except-self/) — prefix and suffix products, no division
- [Longest Consecutive Sequence](./longest-consecutive-sequence/) — only start counting at a sequence's first number
