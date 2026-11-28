import assert from 'node:assert/strict';
import { MinStack } from './solution.ts';

const s = new MinStack();
s.push(-2);
s.push(0);
s.push(-3);
assert.equal(s.getMin(), -3);
s.pop();
assert.equal(s.top(), 0);
assert.equal(s.getMin(), -2); // min must roll back after popping the old minimum

const d = new MinStack(); // duplicate minimums: popping one copy must keep the other
d.push(1);
d.push(1);
d.pop();
assert.equal(d.getMin(), 1);
assert.equal(d.top(), 1);

const m = new MinStack(); // single element, then new smaller and larger values
m.push(5);
assert.ok(m.top() === 5 && m.getMin() === 5);
m.push(7);
assert.ok(m.top() === 7 && m.getMin() === 5);
m.push(3);
assert.equal(m.getMin(), 3);
m.pop();
m.pop();
assert.ok(m.top() === 5 && m.getMin() === 5);

const n = new MinStack(); // extreme values
n.push(2147483647);
n.push(-2147483648);
assert.equal(n.getMin(), -2147483648);
n.pop();
assert.equal(n.getMin(), 2147483647);
console.log('ok');
