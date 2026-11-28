// @start
import java.util.Arrays;

class Solution {
    public int minMeetingRooms(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int rooms = 0;
        int e = 0; // earliest end time not yet "freed"
        for (int start : starts) {
            if (start < ends[e]) {
                rooms++; // nobody has finished yet: need a new room
            } else {
                e++; // someone finished by now: reuse their room
            }
        }
        return rooms;
    }
}
// @end
