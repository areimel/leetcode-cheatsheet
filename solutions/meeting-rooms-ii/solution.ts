// @start
export function minMeetingRooms(intervals: number[][]): number {
	const starts = intervals.map(([s]) => s).sort((a, b) => a - b);
	const ends = intervals.map(([, e]) => e).sort((a, b) => a - b);
	let rooms = 0;
	let e = 0; // earliest end time not yet "freed"
	for (const start of starts) {
		if (start < ends[e]) {
			rooms++; // nobody has finished yet: need a new room
		} else {
			e++; // someone finished by now: reuse their room
		}
	}
	return rooms;
}
// @end
