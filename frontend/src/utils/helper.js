/*It checks that:
There’s some text before @ (no spaces or extra @).
There’s exactly one @.
There’s some text after @ but before a dot.
There’s a dot (.).
There’s some text after the dot (e.g., .com).
And the entire string follows this pattern — no extra characters before or after.*/

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}