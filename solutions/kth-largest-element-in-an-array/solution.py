# @start
import heapq


def find_kth_largest(nums: list[int], k: int) -> int:
    heap = []  # min-heap holding the k largest values seen so far
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)  # evict the smallest; it can't be the kth largest
    return heap[0]  # smallest of the k largest = kth largest
# @end
