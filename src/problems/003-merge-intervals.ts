export type Interval = [start: number, end: number];

/**
 * 3. Merge Intervals
 *
 * Category:   Intervals
 * Difficulty: Medium
 *
 * Problem:
 *   Given an array of intervals where `intervals[i] = [start, end]`, merge all
 *   overlapping intervals and return an array of the non-overlapping intervals
 *   that cover all the intervals in the input. Intervals that only touch at an
 *   endpoint (e.g. [1, 4] and [4, 5]) are treated as overlapping.
 *
 * Approach:
 *   Sort a copy of the intervals by start (then by end). Walk through them,
 *   extending the last merged interval when the current one overlaps it,
 *   otherwise starting a new merged interval. The input array is not mutated.
 *
 * Time complexity:  O(n log n) - dominated by sorting.
 * Space complexity: O(n) - for the sorted copy and the result.
 *
 * @param intervals Array of [start, end] intervals.
 * @returns         Sorted array of merged, non-overlapping intervals.
 */
export function mergeIntervals(intervals: readonly Interval[]): Interval[] {
  if (intervals.length === 0) {
    return [];
  }

  const sorted = intervals
    .map(([start, end]): Interval => [start, end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const first = sorted[0] as Interval;
  const merged: Interval[] = [[first[0], first[1]]];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i] as Interval;
    const last = merged[merged.length - 1] as Interval;
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}
