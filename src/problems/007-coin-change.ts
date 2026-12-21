/**
 * 7. Coin Change
 *
 * Category:   Dynamic Programming
 * Difficulty: Medium
 *
 * Problem:
 *   Given an array of integer coin denominations `coins` and a target integer
 *   `amount`, return the fewest number of coins needed to make up that amount.
 *   If that amount cannot be made up by any combination of the coins, return -1.
 *   You may assume an infinite supply of each coin denomination.
 *
 * Approach:
 *   Use bottom-up 1D dynamic programming where `dp[i]` holds the minimum number
 *   of coins required to form amount `i`, initialized to `amount + 1` (a
 *   sentinel larger than any valid answer) and `dp[0] = 0`. For each target sum
 *   from 1 to `amount`, try every coin denomination `c <= i` and relax
 *   `dp[i] = Math.min(dp[i], dp[i - c] + 1)`.
 *
 * Time complexity:  O(amount * n) - where n is the number of coin denominations.
 * Space complexity: O(amount) - for the 1D DP table of length `amount + 1`.
 *
 * @param coins Positive integer coin denominations.
 * @param amount Non-negative target amount.
 * @returns Minimum number of coins to reach `amount`, or -1 if impossible.
 */
export function coinChange(coins: readonly number[], amount: number): number {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new RangeError("Amount must be a non-negative integer");
  }
  if (amount === 0) {
    return 0;
  }

  const sentinel = amount + 1;
  const dp = new Array<number>(amount + 1).fill(sentinel);
  dp[0] = 0;

  for (let current = 1; current <= amount; current++) {
    let best = sentinel;
    for (const coin of coins) {
      if (coin > 0 && coin <= current) {
        const prev = dp[current - coin];
        if (prev !== undefined && prev + 1 < best) {
          best = prev + 1;
        }
      }
    }
    dp[current] = best;
  }

  const result = dp[amount];
  return result === undefined || result > amount ? -1 : result;
}
