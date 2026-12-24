// Pure logic (tanpa DOM) — dipakai App.jsx di browser dan test.js di Node.
export const DAY = 86400000;

export function foodStats(reviews, foodId) {
  const rs = reviews.filter(r => r.foodId === foodId).sort((a, b) => b.date - a.date);
  const avg = rs.length ? rs.reduce((s, r) => s + r.rating, 0) / rs.length : 0;
  return { reviews: rs, avg, count: rs.length };
}

export function filterFoods(foods, query) {
  const q = query.trim().toLowerCase();
  if (!q) return foods;
  return foods.filter(f => [f.name, f.category, f.desc].join(' ').toLowerCase().includes(q));
}

export function sortFoods(foods, reviews, sort) {
  const avg = id => foodStats(reviews, id).avg;
  const count = id => foodStats(reviews, id).count;
  const latest = id => foodStats(reviews, id).reviews[0]?.date ?? 0;
  const cmp = {
    top: (a, b) => avg(b.id) - avg(a.id) || count(b.id) - count(a.id),
    new: (a, b) => latest(b.id) - latest(a.id),
    az: (a, b) => a.name.localeCompare(b.name, 'id'),
  }[sort];
  return [...foods].sort(cmp || (() => 0));
}
