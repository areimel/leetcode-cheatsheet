import assert from 'node:assert/strict';
import { buildTree, treeToArray } from '../_lib/ts/ds.ts';
import { Codec } from './solution.ts';

function roundTrip(values: (number | null)[]): (number | null)[] {
	const codec = new Codec();
	const data = codec.serialize(buildTree(values));
	assert.equal(typeof data, 'string');
	const tree = codec.deserialize(data);
	assert.equal(codec.serialize(tree), data); // stable
	return tree ? treeToArray(tree) : [];
}

const cases: (number | null)[][] = [
	[], // empty
	[1],
	[1, 2, 3, null, null, 4, 5],
	[1, null, 2, null, 3, null, 4], // right-skewed
	[1, 2, null, 3, null, 4], // left-skewed
	[-1, -2, -3, null, -4], // negatives
	[0, 0, 0], // duplicates and zero
	[1000, -1000, 1000],
	[5, 2, 13, null, null, 7, null, null, 9],
	[10, 20, 30, 40, 50, 60, 70],
];
for (const c of cases) assert.deepEqual(roundTrip(c), c);
console.log('ok');
