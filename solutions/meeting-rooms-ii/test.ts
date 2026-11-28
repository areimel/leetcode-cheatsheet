import assert from 'node:assert/strict';
import { minMeetingRooms } from './solution.ts';

assert.equal(minMeetingRooms([[0, 30], [5, 10], [15, 20]]), 2);
assert.equal(minMeetingRooms([[7, 10], [2, 4]]), 1); // unsorted, no overlap
assert.equal(minMeetingRooms([[1, 5], [5, 10]]), 1); // end == start shares a room
assert.equal(minMeetingRooms([]), 0); // no meetings
assert.equal(minMeetingRooms([[3, 8]]), 1); // single meeting
assert.equal(minMeetingRooms([[1, 5], [2, 6], [3, 7]]), 3); // all overlap
assert.equal(minMeetingRooms([[1, 4], [2, 3], [3, 6], [4, 7]]), 2); // touching ends mixed with overlap
assert.equal(minMeetingRooms([[1, 10], [2, 3], [4, 5], [6, 7]]), 2); // one long meeting
console.log('ok');
