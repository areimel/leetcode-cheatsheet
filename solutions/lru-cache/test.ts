import assert from 'node:assert/strict';
import { LRUCache } from './solution.ts';

// LeetCode example
let c = new LRUCache(2);
c.put(1, 1);
c.put(2, 2);
assert.equal(c.get(1), 1);
c.put(3, 3); // evicts key 2
assert.equal(c.get(2), -1);
c.put(4, 4); // evicts key 1
assert.equal(c.get(1), -1);
assert.equal(c.get(3), 3);
assert.equal(c.get(4), 4);

// capacity 1
c = new LRUCache(1);
c.put(1, 1);
c.put(2, 2);
assert.equal(c.get(1), -1);
assert.equal(c.get(2), 2);

// updating an existing key refreshes it and replaces the value, without evicting
c = new LRUCache(2);
c.put(1, 1);
c.put(2, 2);
c.put(1, 10);
assert.equal(c.get(1), 10);
c.put(3, 3); // key 2 is now the least recently used
assert.equal(c.get(2), -1);
assert.equal(c.get(1), 10);
assert.equal(c.get(3), 3);

// get refreshes recency; a missed get does not change anything
c = new LRUCache(2);
assert.equal(c.get(9), -1);
c.put(1, 1);
c.put(2, 2);
c.get(1);
c.put(3, 3); // evicts 2, not 1
assert.equal(c.get(1), 1);
assert.equal(c.get(2), -1);

// repeated puts of one key at full capacity never evict others
c = new LRUCache(2);
c.put(1, 1);
c.put(2, 2);
c.put(2, 3);
c.put(2, 4);
assert.equal(c.get(1), 1);
assert.equal(c.get(2), 4);
console.log('ok');
