# DSA in TypeScript

A growing collection of **Data Structures & Algorithms** solutions written in **TypeScript**, each with a clear problem summary, complexity analysis and unit tests.

[![CI](https://github.com/Sri1529/dsa-typescript/actions/workflows/ci.yml/badge.svg)](https://github.com/Sri1529/dsa-typescript/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tests](https://img.shields.io/badge/tests-vitest-6E9F18?logo=vitest&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

> Goal: add **one new problem per day**, with tests, to keep practising problem solving and clean, typed code.

## Progress Tracker

| # | Problem | Category | Difficulty | Time | Space | Solution |
|---|---------|----------|------------|------|-------|----------|
| 001 | Two Sum | Arrays & Hashing | Easy | O(n) | O(n) | [001-two-sum.ts](src/problems/001-two-sum.ts) |
| 002 | Valid Parentheses | Stack | Easy | O(n) | O(n) | [002-valid-parentheses.ts](src/problems/002-valid-parentheses.ts) |
| 003 | Merge Intervals | Intervals | Medium | O(n log n) | O(n) | [003-merge-intervals.ts](src/problems/003-merge-intervals.ts) |
| 004 | LRU Cache | Design (Hash Map + Doubly Linked List) | Medium | O(1) per op | O(capacity) | [004-lru-cache.ts](src/problems/004-lru-cache.ts) |
| 005 | Number of Islands | Graphs (BFS) | Medium | O(m·n) | O(m·n) | [005-number-of-islands.ts](src/problems/005-number-of-islands.ts) |
| 006 | Longest Substring Without Repeating Characters | Sliding Window | Medium | O(n) | O(min(n, k)) | [006-longest-substring-without-repeating-characters.ts](src/problems/006-longest-substring-without-repeating-characters.ts) |
| 007 | Coin Change | Dynamic Programming | Medium | O(amount · n) | O(amount) | [007-coin-change.ts](src/problems/007-coin-change.ts) |
| 008 | Implement Trie (Prefix Tree) | Trie | Medium | O(m) per op | O(total chars) | [008-implement-trie.ts](src/problems/008-implement-trie.ts) |
| 009 | Kth Largest Element in an Array | Heap / Priority Queue | Medium | O(n log k) | O(k) | [009-kth-largest-element-in-an-array.ts](src/problems/009-kth-largest-element-in-an-array.ts) |
| 010 | Container With Most Water | Two Pointers | Medium | O(n) | O(1) | [010-container-with-most-water.ts](src/problems/010-container-with-most-water.ts) |

**Solved: 10** · Easy: 2 · Medium: 8 · Hard: 0

## Project Structure

```
dsa-typescript/
├── .github/workflows/ci.yml   # CI: typecheck + tests on push/PR to main
├── src/
│   └── problems/              # One file per problem: NNN-problem-name.ts
├── tests/
│   └── problems.test.ts       # Unit tests for all problems
├── package.json
├── tsconfig.json              # Strict TypeScript settings
└── README.md
```

## Getting Started

Requirements: **Node.js 20+** and npm.

```bash
git clone https://github.com/Sri1529/dsa-typescript.git
cd dsa-typescript
npm ci          # or: npm install
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all unit tests once with Vitest |
| `npm run typecheck` | Type-check the source with strict TypeScript (no output) |
| `npm run build` | Compile `src/` to `dist/` |

## Adding a New Problem

1. Create `src/problems/NNN-problem-name.ts` with the next number.
2. Add a JSDoc block at the top with the problem summary, category, difficulty, approach, and **time/space complexity**.
3. Add test cases (including edge cases) to `tests/problems.test.ts`.
4. Add a row to the **Progress Tracker** table above.
5. Run `npm run typecheck && npm test` before committing.

## License

[MIT](LICENSE) © 2026 Sri Hari Duraisamy
