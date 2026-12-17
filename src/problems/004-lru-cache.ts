/** Internal doubly linked list node. */
class LRUNode<K, V> {
  prev: LRUNode<K, V> | null = null;
  next: LRUNode<K, V> | null = null;

  constructor(
    public key: K,
    public value: V,
  ) {}
}

/**
 * 4. LRU Cache
 *
 * Category:   Design (Hash Map + Doubly Linked List)
 * Difficulty: Medium
 *
 * Problem:
 *   Design a Least Recently Used (LRU) cache with a fixed positive capacity.
 *   `get(key)` returns the value (or -1 if missing) and `put(key, value)`
 *   inserts or updates a key. Both operations count as "using" the key. When
 *   the cache exceeds its capacity, the least recently used key is evicted.
 *
 * Approach:
 *   A hash map gives O(1) key lookup. A doubly linked list keeps keys ordered
 *   by recency: the head side holds the most recently used node and the tail
 *   side the least recently used one. Sentinel head/tail nodes remove edge
 *   cases when adding or removing nodes. Every access unlinks the node and
 *   re-inserts it right after the head sentinel.
 *
 * Time complexity:  O(1) average for both `get` and `put`.
 * Space complexity: O(capacity) - at most `capacity` nodes and map entries.
 */
export class LRUCache<K = number, V = number> {
  private readonly map = new Map<K, LRUNode<K, V>>();
  private readonly head: LRUNode<K, V>; // sentinel: head.next = most recently used
  private readonly tail: LRUNode<K, V>; // sentinel: tail.prev = least recently used

  constructor(private readonly capacity: number) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error("Capacity must be a positive integer");
    }
    this.head = new LRUNode<K, V>(undefined as K, undefined as V);
    this.tail = new LRUNode<K, V>(undefined as K, undefined as V);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  /** Number of entries currently stored. */
  get size(): number {
    return this.map.size;
  }

  /**
   * Returns the value for `key`, or -1 (the classic convention) when absent.
   * A successful lookup marks the key as most recently used.
   */
  get(key: K): V | -1 {
    const node = this.map.get(key);
    if (!node) {
      return -1;
    }
    this.moveToFront(node);
    return node.value;
  }

  /** Inserts or updates `key`, evicting the least recently used entry if full. */
  put(key: K, value: V): void {
    const existing = this.map.get(key);
    if (existing) {
      existing.value = value;
      this.moveToFront(existing);
      return;
    }

    const node = new LRUNode(key, value);
    this.map.set(key, node);
    this.addAfterHead(node);

    if (this.map.size > this.capacity) {
      const lru = this.tail.prev as LRUNode<K, V>;
      this.unlink(lru);
      this.map.delete(lru.key);
    }
  }

  /** Keys ordered from most recently used to least recently used (for inspection/testing). */
  keysMostRecentFirst(): K[] {
    const keys: K[] = [];
    for (let node = this.head.next; node && node !== this.tail; node = node.next) {
      keys.push(node.key);
    }
    return keys;
  }

  private moveToFront(node: LRUNode<K, V>): void {
    this.unlink(node);
    this.addAfterHead(node);
  }

  private unlink(node: LRUNode<K, V>): void {
    const { prev, next } = node;
    if (prev) prev.next = next;
    if (next) next.prev = prev;
    node.prev = null;
    node.next = null;
  }

  private addAfterHead(node: LRUNode<K, V>): void {
    const first = this.head.next as LRUNode<K, V>;
    node.prev = this.head;
    node.next = first;
    this.head.next = node;
    first.prev = node;
  }
}
