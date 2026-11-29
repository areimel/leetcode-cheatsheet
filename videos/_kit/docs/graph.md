# Graph family (`js/22-graph.js`, `css/graph.css`)

Binary trees, general graphs, tries, plus a "current node" token and a loose label. Builders only
create DOM and return handles; they never animate. All coordinates are absolute px on the 1080x1920
stage. Diagram zone is y 420-1180; keep x inside 54-1026. Node ids derive from `o.id`.

Nodes are round `.lc-node.lc-node--round` pieces: animate with `LC.pop`, colour with `LC.ink`.
Edges are `.lc-arrow.lc-edge` divs: as long as the edge, rotated once at build time (`gsap.set`
rotation, origin `0 50%`), drawn parent -> child (or a -> b) by `LC.draw(tl, edge, t)`.
Edges are trimmed to the node borders. Nodes are created after edges, so they sit on top.

## LC.tree(stage, o)
`o: { id, values, x=540, y=440, width=860, levelGap=190, size=100 }`. `values` is a LeetCode
level-order array, `null` = missing (children of a null are not listed, as on LeetCode). `y` is the
top of the root; `width` is the span of the deepest row's centres (4 levels fit x 60-1020).
Returns `{ nodes[], edges[], pos(i) -> {x,y} centre, size, parent(i), left(i), right(i), level(i), all() }`.
`nodes` is indexed like `values` (undefined for null); `edges[i]` runs parent -> node i (none for root).
`parent/left/right` return -1 when absent.
```js
const T = LC.tree('#s-stage', { id: 's-t', values: [1, 2, 3, 4, null, 5, 6] });
LC.draw(tl, T.edges[1], t); LC.pop(tl, T.nodes[1], t + 0.2);
```

## LC.graph(stage, o)
`o: { id, nodes:[{ key, x, y, label? }], edges:[[a,b],...], directed=false, size=100 }`. x/y are
centres. Directed edges get an open arrowhead whose tip touches b's border.
Returns `{ node(key), edge(a,b), pos(key), nodes:{key: el}, edges[] (input order), size, all() }`.
Undirected `edge(a,b)` also finds `[b,a]`. Do not give both `[a,b]` and `[b,a]` when directed (they overlap).
```js
const G = LC.graph(S, { id: 's-g', directed: true, nodes: [{ key: 1, x: 300, y: 500 }, { key: 2, x: 700, y: 500 }], edges: [[1, 2]] });
LC.draw(tl, G.edge(1, 2), t);
```

## LC.trie(stage, o)
`o: { id, words, x=540, y=440, width (span of leaf centres; default 860, capped at 2.2 x size per leaf), levelGap=130, size=84, ends=true }`.
Root (prefix `''`) is a small filled dot; each child shows one letter; end-of-word nodes get a double
ring (inner ring uses the text colour, so it follows `LC.ink`). Siblings are sorted alphabetically.
`ends: false` builds the rings hidden (CSS vars `--ring`, `--rs` on the node); `LC.trieEnd(tl, T, word, t, { dur=0.3 })`
reveals one word's ring (fade + scale pop, `back.out`). Rings still follow `LC.ink` colours.
Returns `{ node(prefix), edge(prefix) (edge into that node), pos(prefix), path(word) -> [root..end] elements,
nodes:{prefix: el}, edges:{prefix: el}, size, all() }`. The bottom of a trie is `y + size + depth*levelGap`.
```js
const R = LC.trie(S, { id: 's-r', words: ['car', 'cat', 'dog'], y: 850, levelGap: 95, size: 80 });
R.path('cat').forEach((el, k) => LC.ink(tl, el, t + k * 0.3));
// ring-by-ring reveal:
const F = LC.trie(S, { id: 's-f', words: ['car', 'cat'], ends: false });
LC.trieEnd(tl, F, 'car', t);
```

## LC.token(stage, o) and LC.tokenTo(tl, token, pos, t, o)
`LC.token(stage, { id, color=LC.C.red, size=100 })`: ink-edged coloured ring, `size + 36` px, that
surrounds a node of that `size`. Returns the element with `._half` set. It starts off-stage; give it a
start with `tl.set(tok, { x: p.x - tok._half, y: p.y - tok._half }, 0)` and reveal with `LC.pop`.
`LC.tokenTo(tl, token, pos, t, { dur=0.45 })` moves it to a centre `{x,y}` (`tree.pos(i)`, `graph.pos(k)`,
`trie.pos(p)`) with x/y transforms. Pass the node `size` (trie 80, etc.) to `LC.token`.

## LC.label(stage, o)
`LC.label(stage, { id, text, x, y, color })`: small italic serif caption centred on (x, y), colour
`var(--lc-line)` unless `color` is given. Plain element; reveal with `LC.blurIn(tl, label, t)`.
