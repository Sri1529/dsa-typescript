/**
 * 2. Valid Parentheses
 *
 * Category:   Stack
 * Difficulty: Easy
 *
 * Problem:
 *   Given a string `s` containing only the characters '()[]{}', determine
 *   whether the brackets are balanced: every opening bracket is closed by the
 *   same type of bracket and in the correct order.
 *
 * Approach:
 *   Push every opening bracket onto a stack. For every closing bracket, the
 *   top of the stack must be the matching opener. The string is valid if the
 *   stack is empty at the end.
 *
 * Time complexity:  O(n) - one pass over the string.
 * Space complexity: O(n) - the stack can hold up to n opening brackets.
 *
 * @param s Input string of brackets.
 * @returns true if the brackets are balanced, otherwise false.
 */
export function isValidParentheses(s: string): boolean {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];

  for (const char of s) {
    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else if (char in pairs) {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    } else {
      return false; // unexpected character
    }
  }

  return stack.length === 0;
}
