/**
 * 9. Kth Largest Element in an Array
 *
 * Category:   Heap / Priority Queue
 * Difficulty: Medium
 *
 * Problem:
 *   Given an integer array `nums` and an integer `k`, return the kth largest
 *   element in the array. This is the kth largest in sorted order, not the kth
 *   distinct element.
 *
 * Approach:
 *   Keep a min-heap of size at most k. Push every number; whenever the heap
 *   grows past k, pop the smallest. After one pass the heap holds the k largest
 *   values and its root is the kth largest. The heap is a small array-backed
 *   binary heap so the solution has no external dependencies.
 *
 * Time complexity:  O(n log k) - each of the n pushes/pops costs O(log k).
 * Space complexity: O(k) - the heap never holds more than k + 1 elements.
 */

export class MinHeap {
  private readonly data: number[] = [];

  get size(): number {
    return this.data.length;
  }

  peek(): number | undefined {
    return this.data[0];
  }

  push(value: number): void {
    this.data.push(value);
    this.siftUp(this.data.length - 1);
  }

  pop(): number | undefined {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0 && last !== undefined) {
      this.data[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  private siftUp(index: number): void {
    let i = index;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.at(parent) <= this.at(i)) break;
      this.swap(i, parent);
      i = parent;
    }
  }

  private siftDown(index: number): void {
    const n = this.data.length;
    let i = index;
    for (;;) {
      const left = 2 * i + 1;
      const right = left + 1;
      let smallest = i;
      if (left < n && this.at(left) < this.at(smallest)) smallest = left;
      if (right < n && this.at(right) < this.at(smallest)) smallest = right;
      if (smallest === i) return;
      this.swap(i, smallest);
      i = smallest;
    }
  }

  private at(i: number): number {
    const value = this.data[i];
    if (value === undefined) throw new RangeError(`Heap index ${i} out of range`);
    return value;
  }

  private swap(a: number, b: number): void {
    const tmp = this.at(a);
    this.data[a] = this.at(b);
    this.data[b] = tmp;
  }
}

export function findKthLargest(nums: readonly number[], k: number): number {
  if (!Number.isInteger(k) || k < 1 || k > nums.length) {
    throw new RangeError(`k must be an integer between 1 and ${nums.length}`);
  }

  const heap = new MinHeap();
  for (const num of nums) {
    heap.push(num);
    if (heap.size > k) heap.pop();
  }

  const result = heap.peek();
  if (result === undefined) throw new RangeError("Heap is empty");
  return result;
}
