// Share of the total vote for one option, as a whole-number percentage.
// Guards against the 0/0 case so an unvoted poll reads 0%, not NaN.
export function percent(count: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((count / total) * 100)
}
