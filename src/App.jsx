import { Fragment, useEffect, useMemo, useState } from 'react';
import { foodStats, filterFoods, sortFoods, DAY } from './logic.js';

const KEY = 'makanapa.v1';

const seed = () => {
  const now = Date.now();
  return {
    foods: [
      { id: 'nasi-goreng', name: 'Nasi Goreng Spesial', category: 'Makanan Berat', emoji: '🍛', desc: 'Nasi goreng telur dengan ayam suwir dan kerupuk.' },
      { id: 'bakso', name: 'Bakso Sapi', category: 'Makanan Berat', emoji: '🍜', desc: 'Bakso urat dengan kuah kaldu sapi dan mi kuning.' },
      { id: 'sate-ayam', name: 'Sate Ayam', category: 'Makanan Berat', emoji: '🍢', desc: 'Sate ayam bakar dengan bumbu kacang dan lontong.' },
      { id: 'soto-ayam', name: 'Soto Ayam', category: 'Makanan Berat', emoji: '🍲', desc: 'Kuah kuning hangat dengan koya dan telur rebus.' },
      { id: 'gado-gado', name: 'Gado-Gado', category: 'Sayuran', emoji: '🥗', desc: 'Sayuran rebus, tahu, tempe, dan lontong dengan saus kacang.' },
      { id: 'martabak', name: 'Martabak Manis', category: 'Camilan', emoji: '🥞', desc: 'Martabak tebal isi cokelat, keju, dan kacang.' },
      { id: 'pisang-goreng', name: 'Pisang Goreng', category: 'Camilan', emoji: '🍌', desc: 'Pisang kepok goreng renyah, cocok dengan kopi.' },
      { id: 'es-teh', name: 'Es Teh Manis', category: 'Minuman', emoji: '🥤', desc: 'Teh melati dingin, manis segar.' },
      { id: 'kopi-susu', name: 'Kopi Susu', category: 'Minuman', emoji: '☕', desc: 'Espresso dengan susu dan gula aren.' },
    ],
    reviews: [
      { id: 's1', foodId: 'nasi-goreng', author: 'Budi', rating: 5, comment: 'Porsinya pas, bumbunya nendang!', date: now - 2 * DAY },
      { id: 's2', foodId: 'nasi-goreng', author: 'Sari', rating: 4, comment: 'Enak, cuma agak berminyak.', date: now - 1 * DAY },
      { id: 's3', foodId: 'bakso', author: 'Andi', rating: 5, comment: 'Kuahnya gurih banget, baksonya kenyal.', date: now - 3 * DAY },
      { id: 's4', foodId: 'bakso', author: 'Rina', rating: 5, comment: 'Sambalnya juara. Pasti balik lagi.', date: now - 1 * DAY },
      { id: 's5', foodId: 'sate-ayam', author: 'Dita', rating: 4, comment: 'Bumbu kacangnya legit, dagingnya empuk.', date: now - 4 * DAY },
      { id: 's6', foodId: 'soto-ayam', author: 'Eko', rating: 4, comment: 'Kuahnya seger, koyanya banyak.', date: now - 2 * DAY },
      { id: 's7', foodId: 'gado-gado', author: 'Fitri', rating: 5, comment: 'Sayurnya fresh dan saus kacangnya pas.', date: now - 5 * DAY },
      { id: 's8', foodId: 'martabak', author: 'Gita', rating: 5, comment: 'Manisnya pas, kejunya melimpah.', date: now - 1 * DAY },
      { id: 's9', foodId: 'martabak', author: 'Hana', rating: 4, comment: 'Enak tapi antreannya lama.', date: now - 6 * DAY },
      { id: 's10', foodId: 'es-teh', author: 'Fajar', rating: 3, comment: 'Biasa aja, agak terlalu manis.', date: now - 2 * DAY },
      { id: 's11', foodId: 'kopi-susu', author: 'Indra', rating: 5, comment: 'Gula arennya wangi, nggak terlalu pahit.', date: now - 1 * DAY },
      { id: 's12', foodId: 'pisang-goreng', author: 'Joko', rating: 4, comment: 'Renyah di luar, lembut di dalam.', date: now - 3 * DAY },
    ],
  };
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.foods) && Array.isArray(saved.reviews)) return saved;
  } catch {}
  return seed();
}

export default function App() {
  const [data, setData] = useState(loadState);
  const { foods, reviews } = data;
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('top');
  const [foodId, setFoodId] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(data)), [data]);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(''), 3000);
    return () => clearTimeout(t);
  }, [msg]);

  const visible = useMemo(
    () => sortFoods(filterFoods(foods, query), reviews, sort),
    [foods, reviews, query, sort]
  );

  // Kalau foodId kosong / tidak ada (mis. setelah tambah makanan), pakai makanan pertama.
  const selectedFood = foods.some(f => f.id === foodId) ? foodId : (foods[0]?.id ?? '');

  function pickFood(id) {
    setFoodId(id);
    document.getElementById('review').scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('author')?.focus({ preventScroll: true });
  }

  function addReview({ author, rating, comment, foodId }) {
    const review = {
      id: Date.now() + Math.random().toString(36).slice(2, 7),
      foodId, author, rating, comment, date: Date.now(),
    };
    setData(d => ({ ...d, reviews: [...d.reviews, review] }));
    setMsg('✅ Review terkirim, makasih!');
  }

  function addFood({ name, category, emoji, desc }) {
    const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'makanan';
    let id = base, n = 2;
    while (foods.some(f => f.id === id)) id = `${base}-${n++}`;
    setData(d => ({
      ...d,
      foods: [...d.foods, { id, name, category: category || 'Lainnya', emoji: emoji || '🍽️', desc }],
    }));
    pickFood(id);
  }

  return (
    <>
      <header className="hero">
        <h1>🍽️ Makan Apa?</h1>
        <p>Rekomendasi makanan dari review jujur orang-orang.</p>
      </header>

      <main>
        <section className="toolbar" aria-label="Cari dan urutkan">
          <input type="search" placeholder="Cari makanan, kategori..." aria-label="Cari makanan"
            value={query} onChange={e => setQuery(e.target.value)} />
          <select aria-label="Urutkan" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="top">⭐ Rating tertinggi</option>
            <option value="new">🕒 Review terbaru</option>
            <option value="az">🔤 Nama A–Z</option>
          </select>
        </section>

        <section className="grid">
          {visible.length
            ? visible.map(f => <FoodCard key={f.id} food={f} reviews={reviews} onReview={pickFood} />)
            : <p className="empty">Belum ada yang cocok. Coba kata lain, atau tambahkan makanannya di bawah.</p>}
        </section>

        <section className="panel" id="review">
          <h2>Beri Review</h2>
          <ReviewForm foods={foods} foodId={selectedFood} setFoodId={setFoodId} onAdd={addReview} msg={msg} />
        </section>

        <AddFoodForm onAdd={addFood} />
      </main>
    </>
  );
}

function FoodCard({ food, reviews, onReview }) {
  const { reviews: rs, avg, count } = foodStats(reviews, food.id);
  const stars = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
  return (
    <article className="card">
      <div className="emoji" aria-hidden="true">{food.emoji}</div>
      <div className="body">
        <div className="head">
          <h3>{food.name}</h3>
          <span className="tag">{food.category}</span>
        </div>
        {food.desc && <p className="desc">{food.desc}</p>}
        <p className="score">
          {count
            ? <><span className="stars" aria-hidden="true">{stars}</span>{' '}{avg.toFixed(1)} · {count} review</>
            : <span className="muted">Belum ada review</span>}
        </p>
        {count > 0 && (
          <details>
            <summary>Lihat {count} review</summary>
            <ul className="reviews">
              {rs.map(r => (
                <li key={r.id}>
                  <div className="who">
                    <b>{r.author}</b>
                    <span className="rstars" aria-hidden="true">{'★'.repeat(r.rating)}</span>
                  </div>
                  <p>{r.comment}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
      <button className="btn outline" type="button" onClick={() => onReview(food.id)}>Beri review</button>
    </article>
  );
}

function ReviewForm({ foods, foodId, setFoodId, onAdd, msg }) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  function submit(e) {
    e.preventDefault();
    const a = author.trim(), c = comment.trim();
    if (!a || !c || !rating || !foodId) return; // normal path sudah dijaga `required`
    onAdd({ author: a, rating, comment: c, foodId });
    setAuthor(''); setRating(0); setComment('');
  }

  return (
    <form onSubmit={submit}>
      <div className="row">
        <label>Makanan
          <select value={foodId} onChange={e => setFoodId(e.target.value)} required>
            {foods.map(f => <option key={f.id} value={f.id}>{f.emoji} {f.name}</option>)}
          </select>
        </label>
        <label>Nama kamu
          <input id="author" value={author} onChange={e => setAuthor(e.target.value)}
            maxLength={40} placeholder="mis. Budi" required />
        </label>
      </div>

      <fieldset className="rating">
        <legend>Rating</legend>
        <div className="star-input">
          {[5, 4, 3, 2, 1].map(n => (
            <Fragment key={n}>
              <input type="radio" name="rating" id={`r${n}`} value={n} checked={rating === n}
                onChange={() => setRating(n)} required={n === 5} aria-label={`${n} bintang`} />
              <label htmlFor={`r${n}`}>★</label>
            </Fragment>
          ))}
        </div>
      </fieldset>

      <label>Komentar
        <textarea value={comment} onChange={e => setComment(e.target.value)} maxLength={500}
          placeholder="Gimana rasanya? Worth it nggak?" required />
      </label>

      <div><button className="btn" type="submit">Kirim review</button></div>
      <p id="msg" role="status" aria-live="polite">{msg}</p>
    </form>
  );
}

function AddFoodForm({ onAdd }) {
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get('name')).trim();
    if (!name) return;
    onAdd({
      name,
      category: String(fd.get('category')).trim(),
      emoji: String(fd.get('emoji')).trim(),
      desc: String(fd.get('desc')).trim(),
    });
    form.reset();
  }

  return (
    <details className="add">
      <summary>➕ Tambah makanan baru</summary>
      <form onSubmit={submit}>
        <div className="row">
          <label>Nama makanan
            <input name="name" maxLength={60} placeholder="mis. Rawon" required />
          </label>
          <label>Kategori
            <input name="category" maxLength={30} placeholder="Makanan Berat / Minuman / Camilan" />
          </label>
        </div>
        <div className="row">
          <label>Emoji
            <input name="emoji" maxLength={8} placeholder="🍲" />
          </label>
          <label>Deskripsi singkat
            <input name="desc" maxLength={120} placeholder="mis. Sup daging kuah hitam khas Jawa Timur" />
          </label>
        </div>
        <div><button className="btn" type="submit">Tambah</button></div>
      </form>
    </details>
  );
}
