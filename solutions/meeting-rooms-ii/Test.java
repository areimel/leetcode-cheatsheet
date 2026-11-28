public class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.eq(2, s.minMeetingRooms(new int[][] {{0, 30}, {5, 10}, {15, 20}}));
        Check.eq(1, s.minMeetingRooms(new int[][] {{7, 10}, {2, 4}})); // unsorted, no overlap
        Check.eq(1, s.minMeetingRooms(new int[][] {{1, 5}, {5, 10}})); // end == start shares a room
        Check.eq(0, s.minMeetingRooms(new int[0][])); // no meetings
        Check.eq(1, s.minMeetingRooms(new int[][] {{3, 8}})); // single meeting
        Check.eq(3, s.minMeetingRooms(new int[][] {{1, 5}, {2, 6}, {3, 7}})); // all overlap
        Check.eq(2, s.minMeetingRooms(new int[][] {{1, 4}, {2, 3}, {3, 6}, {4, 7}})); // touching ends mixed
        Check.eq(2, s.minMeetingRooms(new int[][] {{1, 10}, {2, 3}, {4, 5}, {6, 7}})); // one long meeting
        System.out.println("ok");
    }
}
