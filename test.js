import assert from 'node:assert/strict';
import { foodStats, filterFoods, sortFoods, DAY } from './src/logic.js';

const foods = [
  { id: 'a', name: 'Bakso', category: 'Berat', desc: 'kuah' },
  { id: 'b', name: 'Es Teh', category: 'Minuman', desc: 'dingin' },
  { id: 'c', name: 'Ayam Geprek', category: 'Berat', desc: 'pedas' },
];
const now = Date.now();
const reviews = [
  { foodId: 'a', rating: 5, date: now - 2 * DAY },
  { foodId: 'a', rating: 3, date: now - 1 * DAY },
  { foodId: 'b', rating: 5, date: now - 5 * DAY },
];

// foodStats: rata-rata, jumlah, urut terbaru dulu, tanpa review = 0
const s = foodStats(reviews, 'a');
assert.equal(s.count, 2);
assert.equal(s.avg, 4);
assert.equal(s.reviews[0].date, now - 1 * DAY);
assert.equal(foodStats(reviews, 'c').count, 0);
assert.equal(foodStats(reviews, 'c').avg, 0);

// filterFoods: cocok nama/kategori/deskripsi, case-insensitive, query kosong = semua
assert.deepEqual(filterFoods(foods, 'kuah').map(f => f.id), ['a']);
assert.deepEqual(filterFoods(foods, 'BERAT').map(f => f.id), ['a', 'c']);
assert.deepEqual(filterFoods(foods, '  ').map(f => f.id), ['a', 'b', 'c']);

// sortFoods: top = rating lalu jumlah; new = review terbaru; az = nama; tidak memutasi input
assert.deepEqual(sortFoods(foods, reviews, 'top').map(f => f.id), ['b', 'a', 'c']);
assert.deepEqual(sortFoods(foods, reviews, 'new').map(f => f.id), ['a', 'b', 'c']);
assert.deepEqual(sortFoods(foods, reviews, 'az').map(f => f.id), ['c', 'a', 'b']);
assert.deepEqual(foods.map(f => f.id), ['a', 'b', 'c']);

console.log('✅ logic ok');
