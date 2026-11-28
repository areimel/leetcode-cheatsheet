import assert from 'node:assert/strict';
import { exist } from './solution.ts';

const g = (...rows: string[]) => rows.map((r) => r.split(''));

const grid = g('ABCE', 'SFCS', 'ADEE');
assert.equal(exist(grid, 'ABCCED'), true);
assert.equal(exist(grid, 'SEE'), true);
assert.equal(exist(grid, 'ABCB'), false); // would need to reuse the B
assert.deepEqual(grid, g('ABCE', 'SFCS', 'ADEE')); // board restored
assert.equal(exist(g('A'), 'A'), true); // single cell
assert.equal(exist(g('A'), 'AA'), false); // word longer than board
assert.equal(exist(g('AB'), 'BA'), true); // single row, backwards
assert.equal(exist(g('AAAA'), 'AAAAA'), false); // all same letter, too long
// first branch from the A fails and must be undone before the second succeeds
assert.equal(exist(g('ABA', 'DCB'), 'ABCD'), true);
assert.equal(exist(g('CAA', 'AAA', 'BCD'), 'AAB'), true);
assert.equal(exist(g('ab', 'cd'), 'acdb'), true); // a loop around the 2x2
assert.equal(exist(g('ab', 'cd'), 'abdc'), true);
assert.equal(exist(g('ab', 'cd'), 'adbc'), false); // diagonal moves are not allowed
console.log('ok');
