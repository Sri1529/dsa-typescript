/**
 * 8. Implement Trie (Prefix Tree)
 *
 * Category:   Trie
 * Difficulty: Medium
 *
 * Problem:
 *   Implement a Trie (prefix tree) supporting `insert(word)`, `search(word)`,
 *   and `startsWith(prefix)` operations for efficient string storage and
 *   prefix-based lookups.
 *
 * Approach:
 *   Represent each node with a `Map<string, TrieNode>` mapping characters to
 *   child nodes and a boolean `isEndOfWord` flag. Inserting walks character by
 *   character, creating child nodes as needed, and marks the terminal node.
 *   `search` and `startsWith` share a helper that traverses the prefix path;
 *   `search` additionally verifies `isEndOfWord === true`.
 *
 * Time complexity:  O(m) per operation - where m is the length of the word or prefix.
 * Space complexity: O(total characters) - across all inserted words.
 */

class TrieNode {
  readonly children = new Map<string, TrieNode>();
  isEndOfWord = false;
}

export class Trie {
  private readonly root = new TrieNode();

  /** Inserts a word into the trie. */
  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {
      let next = node.children.get(ch);
      if (next === undefined) {
        next = new TrieNode();
        node.children.set(ch, next);
      }
      node = next;
    }
    node.isEndOfWord = true;
  }

  /** Returns true if the exact word exists in the trie. */
  search(word: string): boolean {
    const node = this.findNode(word);
    return node !== undefined && node.isEndOfWord;
  }

  /** Returns true if any inserted word starts with the given prefix. */
  startsWith(prefix: string): boolean {
    return this.findNode(prefix) !== undefined;
  }

  private findNode(text: string): TrieNode | undefined {
    let node: TrieNode | undefined = this.root;
    for (const ch of text) {
      node = node.children.get(ch);
      if (node === undefined) {
        return undefined;
      }
    }
    return node;
  }
}
