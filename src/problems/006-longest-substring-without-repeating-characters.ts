/**
 * 6. Longest Substring Without Repeating Characters
 *
 * Category:   Sliding Window
 * Difficulty: Medium
 *
 * Problem:
 *   Given a string s, find the length of the longest substring without
 *   repeating characters.
 *
 * Approach:
 *   Maintain a sliding window [left, right] over the string and a Map storing
 *   each character's most recent index. When s[right] has been seen at an index
 *   >= left, advance left to lastSeen + 1 so the window remains duplicate-free.
 *   Update the character's last seen index and record the maximum window size.
 *
 * Time complexity:  O(n) - each character is visited once by the right pointer,
 *                   and the left pointer only moves forward.
 * Space complexity: O(min(n, k)) - where k is the size of the character set.
 *
 * @param s Input string.
 * @returns Length of the longest substring with all unique characters.
 */
export function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s.charAt(right);
    const prevIndex = lastSeen.get(ch);
    if (prevIndex !== undefined && prevIndex >= left) {
      left = prevIndex + 1;
    }
    lastSeen.set(ch, right);
    const windowLength = right - left + 1;
    if (windowLength > maxLength) {
      maxLength = windowLength;
    }
  }

  return maxLength;
}
