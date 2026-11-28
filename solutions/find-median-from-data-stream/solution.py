# @start
import heapq


class MedianFinder:
    def __init__(self):
        self.low = []   # max-heap (negated values): the smaller half
        self.high = []  # min-heap: the larger half

    def add_num(self, num: int) -> None:
        # Route through low so the largest of the small half moves to high
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):  # keep low the same size or one bigger
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
# @end
