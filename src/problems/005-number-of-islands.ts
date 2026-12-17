export type Cell = "0" | "1";

/**
 * 5. Number of Islands
 *
 * Category:   Graphs (BFS)
 * Difficulty: Medium
 *
 * Problem:
 *   Given an m x n grid of '1' (land) and '0' (water), count the number of
 *   islands. An island is surrounded by water and formed by connecting
 *   adjacent land cells horizontally or vertically (not diagonally).
 *
 * Approach:
 *   Scan every cell. When an unvisited land cell is found, it starts a new
 *   island; a breadth-first search then marks every land cell connected to it
 *   as visited ('0'). A queue (with a moving head index) avoids recursion, so
 *   large grids cannot overflow the call stack. The caller's grid is copied
 *   and therefore not mutated.
 *
 * Time complexity:  O(m * n) - every cell is visited a constant number of times.
 * Space complexity: O(m * n) - for the grid copy and the BFS queue in the worst case.
 *
 * @param grid m x n grid of '0' and '1' characters.
 * @returns    Number of islands.
 */
export function numIslands(grid: readonly (readonly Cell[])[]): number {
  if (grid.length === 0) {
    return 0;
  }

  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const visited: boolean[][] = grid.map((row) => row.map((cell) => cell === "0"));
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const;

  let islands = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (visited[r]?.[c]) continue;

      islands++;
      const queue: Array<[number, number]> = [[r, c]];
      (visited[r] as boolean[])[c] = true;

      for (let head = 0; head < queue.length; head++) {
        const [cr, cc] = queue[head] as [number, number];
        for (const [dr, dc] of directions) {
          const nr = cr + dr;
          const nc = cc + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
          const row = visited[nr] as boolean[];
          if (row[nc]) continue;
          row[nc] = true;
          queue.push([nr, nc]);
        }
      }
    }
  }

  return islands;
}

/** Convenience helper to build a grid from strings such as "110". */
export function toGrid(rows: readonly string[]): Cell[][] {
  return rows.map((row) =>
    [...row].map((ch) => {
      if (ch !== "0" && ch !== "1") throw new Error(`Invalid cell: ${ch}`);
      return ch;
    }),
  );
}
