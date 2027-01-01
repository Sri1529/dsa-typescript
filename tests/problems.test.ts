import { describe, expect, it } from "vitest";
import { twoSum } from "../src/problems/001-two-sum.js";
import { isValidParentheses } from "../src/problems/002-valid-parentheses.js";
import { mergeIntervals, type Interval } from "../src/problems/003-merge-intervals.js";
import { LRUCache } from "../src/problems/004-lru-cache.js";
import { numIslands, toGrid } from "../src/problems/005-number-of-islands.js";
import { lengthOfLongestSubstring } from "../src/problems/006-longest-substring-without-repeating-characters.js";
import { coinChange } from "../src/problems/007-coin-change.js";
import { Trie } from "../src/problems/008-implement-trie.js";
import { findKthLargest, MinHeap } from "../src/problems/009-kth-largest-element-in-an-array.js";
import { maxArea } from "../src/problems/010-container-with-most-water.js";


describe("001 - Two Sum", () => {
  it("finds the pair in a basic example", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("finds a pair that is not at the start", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it("handles duplicate values", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
    expect(twoSum([2, 5, 5, 11], 10)).toEqual([1, 2]);
  });

  it("handles negative numbers and zero", () => {
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
    expect(twoSum([0, 4, 3, 0], 0)).toEqual([0, 3]);
  });

  it("does not use the same element twice", () => {
    expect(() => twoSum([3, 2, 4], 6)).not.toThrow();
    expect(() => twoSum([1, 2, 3], 7)).toThrow();
  });

  it("throws when no pair exists, including empty and single-element inputs", () => {
    expect(() => twoSum([], 0)).toThrow();
    expect(() => twoSum([5], 10)).toThrow();
    expect(() => twoSum([1, 2, 3], 100)).toThrow();
  });

  it("does not mutate the input", () => {
    const nums = [2, 7, 11, 15];
    twoSum(nums, 9);
    expect(nums).toEqual([2, 7, 11, 15]);
  });
});

describe("002 - Valid Parentheses", () => {
  it("accepts simple and nested balanced strings", () => {
    expect(isValidParentheses("()")).toBe(true);
    expect(isValidParentheses("()[]{}")).toBe(true);
    expect(isValidParentheses("{[]}")).toBe(true);
    expect(isValidParentheses("([{}])")).toBe(true);
  });

  it("treats the empty string as valid", () => {
    expect(isValidParentheses("")).toBe(true);
  });

  it("rejects mismatched types", () => {
    expect(isValidParentheses("(]")).toBe(false);
    expect(isValidParentheses("([)]")).toBe(false);
  });

  it("rejects unclosed or extra closing brackets", () => {
    expect(isValidParentheses("(")).toBe(false);
    expect(isValidParentheses("(((")).toBe(false);
    expect(isValidParentheses(")")).toBe(false);
    expect(isValidParentheses("()]")).toBe(false);
  });

  it("rejects a single opening or closing bracket", () => {
    expect(isValidParentheses("[")).toBe(false);
    expect(isValidParentheses("}")).toBe(false);
  });

  it("rejects unexpected characters", () => {
    expect(isValidParentheses("(a)")).toBe(false);
  });
});

describe("003 - Merge Intervals", () => {
  it("merges overlapping intervals", () => {
    expect(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])).toEqual([
      [1, 6],
      [8, 10],
      [15, 18],
    ]);
  });

  it("merges intervals that touch at an endpoint", () => {
    expect(mergeIntervals([[1, 4], [4, 5]])).toEqual([[1, 5]]);
  });

  it("handles unsorted input", () => {
    expect(mergeIntervals([[8, 10], [1, 3], [15, 18], [2, 6]])).toEqual([
      [1, 6],
      [8, 10],
      [15, 18],
    ]);
  });

  it("handles an interval fully contained in another", () => {
    expect(mergeIntervals([[1, 10], [2, 3], [4, 5]])).toEqual([[1, 10]]);
  });

  it("handles duplicates", () => {
    expect(mergeIntervals([[1, 4], [1, 4], [2, 3]])).toEqual([[1, 4]]);
  });

  it("returns an empty array for empty input", () => {
    expect(mergeIntervals([])).toEqual([]);
  });

  it("returns a copy of a single interval", () => {
    const input: Interval[] = [[5, 7]];
    const result = mergeIntervals(input);
    expect(result).toEqual([[5, 7]]);
    expect(result[0]).not.toBe(input[0]);
  });

  it("keeps disjoint intervals separate and sorted", () => {
    expect(mergeIntervals([[5, 6], [1, 2], [3, 4]])).toEqual([
      [1, 2],
      [3, 4],
      [5, 6],
    ]);
  });

  it("handles negative bounds", () => {
    expect(mergeIntervals([[-5, -2], [-3, 0], [1, 2]])).toEqual([
      [-5, 0],
      [1, 2],
    ]);
  });

  it("does not mutate the input intervals", () => {
    const input: Interval[] = [[1, 3], [2, 6]];
    mergeIntervals(input);
    expect(input).toEqual([[1, 3], [2, 6]]);
  });
});

describe("004 - LRU Cache", () => {
  it("stores and retrieves values", () => {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    expect(cache.get(1)).toBe(1);
  });

  it("returns -1 for missing keys and an empty cache", () => {
    const cache = new LRUCache(2);
    expect(cache.get(42)).toBe(-1);
  });

  it("evicts the least recently used key (classic LeetCode sequence)", () => {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    expect(cache.get(1)).toBe(1);
    cache.put(3, 3); // evicts key 2
    expect(cache.get(2)).toBe(-1);
    cache.put(4, 4); // evicts key 1
    expect(cache.get(1)).toBe(-1);
    expect(cache.get(3)).toBe(3);
    expect(cache.get(4)).toBe(4);
  });

  it("updating an existing key refreshes its recency", () => {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(1, 10); // key 1 becomes most recent, value updated
    cache.put(3, 3); // evicts key 2
    expect(cache.get(2)).toBe(-1);
    expect(cache.get(1)).toBe(10);
    expect(cache.get(3)).toBe(3);
  });

  it("a get refreshes recency but a miss does not change anything", () => {
    const cache = new LRUCache(3);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(3, 3);
    cache.get(99);
    expect(cache.keysMostRecentFirst()).toEqual([3, 2, 1]);
    cache.get(1);
    expect(cache.keysMostRecentFirst()).toEqual([1, 3, 2]);
  });

  it("works with capacity 1", () => {
    const cache = new LRUCache(1);
    cache.put(1, 1);
    cache.put(2, 2);
    expect(cache.get(1)).toBe(-1);
    expect(cache.get(2)).toBe(2);
    expect(cache.size).toBe(1);
  });

  it("never exceeds capacity and keeps correct order under many writes", () => {
    const cache = new LRUCache<number, number>(3);
    for (let i = 1; i <= 10; i++) cache.put(i, i * 10);
    expect(cache.size).toBe(3);
    expect(cache.keysMostRecentFirst()).toEqual([10, 9, 8]);
    expect(cache.get(7)).toBe(-1);
  });

  it("supports string keys via generics", () => {
    const cache = new LRUCache<string, string>(2);
    cache.put("a", "A");
    cache.put("b", "B");
    cache.get("a");
    cache.put("c", "C");
    expect(cache.get("b")).toBe(-1);
    expect(cache.get("a")).toBe("A");
  });

  it("rejects invalid capacities", () => {
    expect(() => new LRUCache(0)).toThrow();
    expect(() => new LRUCache(-1)).toThrow();
    expect(() => new LRUCache(1.5)).toThrow();
  });
});

describe("005 - Number of Islands", () => {
  it("counts a single island", () => {
    expect(
      numIslands(toGrid(["11110", "11010", "11000", "00000"])),
    ).toBe(1);
  });

  it("counts multiple islands", () => {
    expect(
      numIslands(toGrid(["11000", "11000", "00100", "00011"])),
    ).toBe(3);
  });

  it("does not connect diagonal land cells", () => {
    expect(numIslands(toGrid(["10", "01"]))).toBe(2);
  });

  it("returns 0 for an empty grid", () => {
    expect(numIslands([])).toBe(0);
    expect(numIslands([[]])).toBe(0);
  });

  it("returns 0 for an all-water grid", () => {
    expect(numIslands(toGrid(["000", "000"]))).toBe(0);
  });

  it("handles single cells", () => {
    expect(numIslands(toGrid(["1"]))).toBe(1);
    expect(numIslands(toGrid(["0"]))).toBe(0);
  });

  it("handles single row and single column grids", () => {
    expect(numIslands(toGrid(["10101"]))).toBe(3);
    expect(numIslands(toGrid(["1", "0", "1", "1"]))).toBe(2);
  });

  it("counts a fully connected grid as one island", () => {
    expect(numIslands(toGrid(["111", "111", "111"]))).toBe(1);
  });

  it("handles disconnected grids with complex shapes", () => {
    expect(
      numIslands(toGrid(["10111", "10101", "11101"])),
    ).toBe(1);
    expect(
      numIslands(toGrid(["10001", "00000", "10001"])),
    ).toBe(4);
  });

  it("handles a large grid without stack overflow", () => {
    const size = 300;
    const grid = Array.from({ length: size }, () => Array<"1">(size).fill("1"));
    expect(numIslands(grid)).toBe(1);
  });

  it("does not mutate the input grid", () => {
    const grid = toGrid(["11", "01"]);
    numIslands(grid);
    expect(grid).toEqual(toGrid(["11", "01"]));
  });
});

describe("006 - Longest Substring Without Repeating Characters", () => {
  it("finds the longest unique substring in classic examples", () => {
    expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
    expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
    expect(lengthOfLongestSubstring("pwwkew")).toBe(3);
  });

  it("handles empty and single-character strings", () => {
    expect(lengthOfLongestSubstring("")).toBe(0);
    expect(lengthOfLongestSubstring("a")).toBe(1);
  });

  it("handles strings with all unique characters", () => {
    expect(lengthOfLongestSubstring("abcdef")).toBe(6);
  });

  it("handles overlapping repeats without moving left backward", () => {
    expect(lengthOfLongestSubstring("dvdf")).toBe(3);
    expect(lengthOfLongestSubstring("abba")).toBe(2);
    expect(lengthOfLongestSubstring("tmmzuxt")).toBe(5);
  });

  it("handles spaces and punctuation", () => {
    expect(lengthOfLongestSubstring("a b c a")).toBe(3);
    expect(lengthOfLongestSubstring("!@# !@#")).toBe(4);
  });
});

describe("007 - Coin Change", () => {
  it("finds the minimum number of coins in classic examples", () => {
    expect(coinChange([1, 2, 5], 11)).toBe(3);
    expect(coinChange([2, 5, 10, 1], 27)).toBe(4);
  });

  it("handles cases where greedy fails", () => {
    expect(coinChange([1, 3, 4], 6)).toBe(2);
    expect(coinChange([186, 419, 83, 408], 6249)).toBe(20);
  });

  it("returns 0 when amount is 0", () => {
    expect(coinChange([1, 2, 5], 0)).toBe(0);
    expect(coinChange([], 0)).toBe(0);
  });

  it("returns -1 when amount cannot be formed", () => {
    expect(coinChange([2], 3)).toBe(-1);
    expect(coinChange([], 5)).toBe(-1);
    expect(coinChange([5, 10], 3)).toBe(-1);
  });

  it("throws for negative or non-integer amounts", () => {
    expect(() => coinChange([1, 2], -1)).toThrow(RangeError);
    expect(() => coinChange([1, 2], 2.5)).toThrow(RangeError);
  });

  it("does not mutate the input coins array", () => {
    const coins = [5, 1, 2];
    coinChange(coins, 11);
    expect(coins).toEqual([5, 1, 2]);
  });
});





























describe("008 - Implement Trie (Prefix Tree)", () => {
  it("inserts words and distinguishes exact matches from prefixes", () => {
    const trie = new Trie();
    trie.insert("apple");
    expect(trie.search("apple")).toBe(true);
    expect(trie.search("app")).toBe(false);
    expect(trie.startsWith("app")).toBe(true);

    trie.insert("app");
    expect(trie.search("app")).toBe(true);
  });

  it("handles multiple overlapping words", () => {
    const trie = new Trie();
    for (const word of ["car", "card", "care", "cat", "dog"]) {
      trie.insert(word);
    }
    expect(trie.search("car")).toBe(true);
    expect(trie.search("card")).toBe(true);
    expect(trie.search("ca")).toBe(false);
    expect(trie.startsWith("ca")).toBe(true);
    expect(trie.startsWith("do")).toBe(true);
    expect(trie.startsWith("bat")).toBe(false);
  });

  it("returns false for lookups on an empty trie", () => {
    const trie = new Trie();
    expect(trie.search("hello")).toBe(false);
    expect(trie.startsWith("h")).toBe(false);
    expect(trie.startsWith("")).toBe(true);
    expect(trie.search("")).toBe(false);
  });

  it("supports inserting the empty string and duplicate words", () => {
    const trie = new Trie();
    trie.insert("");
    expect(trie.search("")).toBe(true);

    trie.insert("node");
    trie.insert("node");
    expect(trie.search("node")).toBe(true);
    expect(trie.startsWith("nod")).toBe(true);
  });
});

describe("009 - Kth Largest Element in an Array", () => {
  it("returns the kth largest in basic examples", () => {
    expect(findKthLargest([3, 2, 1, 5, 6, 4], 2)).toBe(5);
    expect(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)).toBe(4);
  });

  it("counts duplicates as separate elements", () => {
    expect(findKthLargest([7, 7, 7, 1], 3)).toBe(7);
    expect(findKthLargest([2, 2, 1], 3)).toBe(1);
  });

  it("handles k = 1, k = n and a single element", () => {
    expect(findKthLargest([4, 9, 1], 1)).toBe(9);
    expect(findKthLargest([4, 9, 1], 3)).toBe(1);
    expect(findKthLargest([42], 1)).toBe(42);
  });

  it("works with negative numbers", () => {
    expect(findKthLargest([-1, -5, -3, 0], 2)).toBe(-1);
  });

  it("matches a sort-based reference on a larger input", () => {
    const nums = Array.from({ length: 200 }, (_, i) => (i * 37) % 101 - 50);
    const sorted = [...nums].sort((a, b) => b - a);
    for (const k of [1, 10, 50, 150, 200]) {
      expect(findKthLargest(nums, k)).toBe(sorted[k - 1]);
    }
  });

  it("throws for an out-of-range k", () => {
    expect(() => findKthLargest([1, 2, 3], 0)).toThrow(RangeError);
    expect(() => findKthLargest([1, 2, 3], 4)).toThrow(RangeError);
    expect(() => findKthLargest([], 1)).toThrow(RangeError);
  });
});

describe("009 - MinHeap helper", () => {
  it("pops values in ascending order", () => {
    const heap = new MinHeap();
    for (const v of [5, 3, 8, 1, 9, 2]) heap.push(v);
    const out: number[] = [];
    while (heap.size > 0) {
      const v = heap.pop();
      if (v !== undefined) out.push(v);
    }
    expect(out).toEqual([1, 2, 3, 5, 8, 9]);
    expect(heap.pop()).toBeUndefined();
    expect(heap.peek()).toBeUndefined();
  });
});

describe("010 - Container With Most Water", () => {
  it("solves the classic example", () => {
    expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
  });

  it("handles the smallest valid input", () => {
    expect(maxArea([1, 1])).toBe(1);
    expect(maxArea([4, 0])).toBe(0);
  });

  it("returns 0 when there are fewer than two lines", () => {
    expect(maxArea([])).toBe(0);
    expect(maxArea([5])).toBe(0);
  });

  it("works for increasing, decreasing and flat heights", () => {
    expect(maxArea([1, 2, 3, 4, 5])).toBe(6);
    expect(maxArea([5, 4, 3, 2, 1])).toBe(6);
    expect(maxArea([3, 3, 3, 3])).toBe(9);
  });

  it("matches a brute-force reference on a larger input", () => {
    const height = Array.from({ length: 150 }, (_, i) => (i * 53) % 97);
    let expected = 0;
    for (let i = 0; i < height.length; i++) {
      for (let j = i + 1; j < height.length; j++) {
        expected = Math.max(expected, Math.min(height[i] ?? 0, height[j] ?? 0) * (j - i));
      }
    }
    expect(maxArea(height)).toBe(expected);
  });
});
