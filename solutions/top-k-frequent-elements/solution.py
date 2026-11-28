# @start
from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    # buckets[f] holds the numbers that appear exactly f times
    buckets = [[] for _ in range(len(nums) + 1)]
    for num, freq in count.items():
        buckets[freq].append(num)

    result = []
    for freq in range(len(nums), 0, -1):  # most frequent first
        for num in buckets[freq]:
            result.append(num)
            if len(result) == k:
                return result
    return result
# @end
