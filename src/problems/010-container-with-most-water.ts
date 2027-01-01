/**
 * 10. Container With Most Water
 *
 * Category:   Two Pointers
 * Difficulty: Medium
 *
 * Problem:
 *   Given an array `height` where height[i] is the height of a vertical line
 *   drawn at x = i, pick two lines that, together with the x-axis, form a
 *   container holding the most water. Return that maximum amount of water.
 *   The container cannot be slanted.
 *
 * Approach:
 *   Start with one pointer at each end, which gives the widest container.
 *   The water level is limited by the shorter line, so moving the taller
 *   pointer inwards can never help: the width shrinks and the height stays
 *   capped by the same short line. Always move the pointer at the shorter
 *   line and track the best area seen along the way.
 *
 * Time complexity:  O(n) - each step moves one pointer, so at most n - 1 steps.
 * Space complexity: O(1) - only a few counters are used.
 */

export function maxArea(height: readonly number[]): number {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const leftHeight = height[left] ?? 0;
    const rightHeight = height[right] ?? 0;
    const area = Math.min(leftHeight, rightHeight) * (right - left);
    if (area > best) best = area;

    if (leftHeight < rightHeight) {
      left++;
    } else {
      right--;
    }
  }

  return best;
}
