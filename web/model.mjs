export function rank(entries) {
  let place = 0;
  return entries
    .filter((r) => r[1] != null)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([n, v], i, all) => {
      if (!i || v !== all[i - 1][1]) place = i + 1;
      return [n, v, place];
    });
}
export function leader(a, b) {
  return a == null || b == null ? null : a === b ? "tie" : a > b ? "a" : "b";
}
