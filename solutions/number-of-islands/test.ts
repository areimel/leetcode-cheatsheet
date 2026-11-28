import assert from 'node:assert/strict';
import { numIslands } from './solution.ts';

// Fresh grid from strings, since the solution mutates its input.
const g = (rows: string[]): string[][] => rows.map((row) => row.split(''));

assert.equal(numIslands(g(['11110', '11010', '11000', '00000'])), 1);
assert.equal(numIslands(g(['11000', '11000', '00100', '00011'])), 3);
assert.equal(numIslands(g([])), 0); // empty grid
assert.equal(numIslands(g([''])), 0); // one empty row
assert.equal(numIslands(g(['0'])), 0); // all water
assert.equal(numIslands(g(['1'])), 1); // single land cell
assert.equal(numIslands(g(['111', '111', '111'])), 1); // all land
assert.equal(numIslands(g(['101', '010', '101'])), 5); // diagonals do not connect
assert.equal(numIslands(g(['10101'])), 3); // single row
assert.equal(numIslands(g(['1', '0', '1'])), 2); // single column
assert.equal(numIslands(g(['111', '010', '111'])), 1); // joined through the middle
console.log('ok');
