/**
 * 1. Two Sum
 *
 * Category:   Arrays & Hashing
 * Difficulty: Easy
 *
 * Problem:
 *   Given an array of integers `nums` and an integer `target`, return the
 *   indices of the two numbers that add up to `target`. Each input has
 *   exactly one solution, and the same element may not be used twice.
 *
 * Approach:
 *   One pass with a hash map from value -> index. For each number, check
 *   whether its complement (`target - num`) was seen earlier; if so, return
 *   both indices. Otherwise store the current number.
 *
 * Time complexity:  O(n) - each element is visited once, map lookups are O(1) average.
 * Space complexity: O(n) - the map stores up to n entries.
 *
 * @param nums   Array of integers.
 * @param target Target sum.
 * @returns      A tuple of the two indices `[i, j]` with `i < j`.
 * @throws       Error when no valid pair exists.
 */
export function twoSum(nums: readonly number[], target: number): [number, number] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i] as number;
    const complement = target - num;
    const j = seen.get(complement);
    if (j !== undefined) {
      return [j, i];
    }
    // Store the first occurrence so duplicate values still resolve correctly.
    if (!seen.has(num)) {
      seen.set(num, i);
    }
  }

  throw new Error("No two numbers add up to the target");
}
