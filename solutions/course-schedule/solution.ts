// @start
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
	const graph: number[][] = Array.from({ length: numCourses }, () => []); // prereq -> courses it unlocks
	const indegree: number[] = new Array(numCourses).fill(0);
	for (const [course, prereq] of prerequisites) {
		graph[prereq].push(course);
		indegree[course]++;
	}

	// Array + head index instead of shift(), which is O(n) per call.
	const queue: number[] = [];
	for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);
	let head = 0;
	let taken = 0;
	while (head < queue.length) {
		const course = queue[head++];
		taken++;
		for (const next of graph[course]) {
			if (--indegree[next] === 0) queue.push(next);
		}
	}
	return taken === numCourses; // anything left over is stuck in a cycle
}
// @end
