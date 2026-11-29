# 3Sum: storylines

Picked: **A**. Seal 零 means "zero": the triples must sum to zero. Example is the article's own
`nums = [-1, 0, 1, 2, -1, -4]`, sorted to `[-4, -1, -1, 0, 1, 2]` (6 cells), answer `[[-1,-1,2],[-1,0,1]]`.

- **A. Fix one, steer two, skip repeats** (picked). Hook: brute force is n cubed, promise sort + fix one + pointers. I: fixing one turns it into Two Sum; sort and steer by the sum. II: walk i=-4 (nothing), i=-1 (two hits). III: the next i is -1 again; without the skip `[-1,0,1]` is recorded twice; compare with the previous i.
- **B. Triplets as a ledger.** Show the output list growing and a duplicate row being rejected. Rejected: the article says a set of triplets is the shortcut to avoid, so the picture would teach the wrong tool.
- **C. Early exit first.** Lead with "once nums[i] > 0, stop". Rejected: a minor optimisation; duplicates are the article's "hard part".

## Hand trace

Code: sort; for i in range(n-2): break if nums[i]>0; continue if nums[i]==nums[i-1]; left=i+1, right=n-1.
nums sorted = [-4, -1, -1, 0, 1, 2] (idx 0-5), n=6, i runs 0..3.

- i=0 (-4): l=1, r=5: -4-1+2=-3 <0, left->2. -4-1+2=-3 <0, left->3. -4+0+2=-2 <0, left->4. -4+1+2=-1 <0, left->5. left==right, stop. No hit.
- i=1 (-1): not > 0; nums[1] != nums[0]. l=2, r=5: -1-1+2=0 HIT, record [-1,-1,2]; left->3, right->4; nums[3]=0 != nums[2]=-1, no skip. l=3, r=4: -1+0+1=0 HIT, record [-1,0,1]; left->4, right->3; loop ends.
- i=2 (-1): nums[2]==nums[1], continue (skipped). Without the skip: l=3,r=5: -1+0+2=1>0, right->4; -1+0+1=0 records [-1,0,1] a second time (the duplicate shown in III).
- i=3 (0): not > 0. l=4, r=5: 0+1+2=3 >0, right->4; left==right, stop. No hit.
- Result: [[-1,-1,2],[-1,0,1]]. Matches the article. Time O(n²), space O(n).

Note: skipping duplicate `left` after a hit is not exercised by this example (nums[3]=0 differs from nums[2]); the film does not claim it. Video shows only the i-skip.
