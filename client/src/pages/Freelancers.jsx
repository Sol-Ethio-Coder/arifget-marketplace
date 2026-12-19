import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import FreelancerCard from '../components/FreelancerCard.jsx';
import { getCategories, getFreelancers } from '../api.js';

export default function Freelancers() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const [categories, setCategories] = useState([]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    getFreelancers({ search: q, category })
      .then(setList)
      .catch(() => setError('We could not load freelancers. Please try again.'))
      .finally(() => setLoading(false));
  }, [q, category]);

  const update = (next) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    setParams(p);
  };

  return (
    <div className="container page">
      <h1>Find freelancers</h1>
      <SearchBar key={q} initial={q} onSearch={(v) => update({ q: v })} />
      <div className="filters" role="group" aria-label="Filter by category">
        <button className={!category ? 'on' : ''} onClick={() => update({ category: '' })}>All</button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={category === c.id ? 'on' : ''}
            onClick={() => update({ category: c.id })}
          >
            {c.name}
          </button>
        ))}
      </div>

      {loading && <p className="muted">Loading freelancers…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && list.length === 0 && (
        <div className="empty">
          <h3>No freelancers match your search</h3>
          <p className="muted">Try a different skill or city, or clear the filters.</p>
          <button className="btn btn-outline" onClick={() => setParams({})}>Clear filters</button>
        </div>
      )}
      {!loading && list.length > 0 && (
        <>
          <p className="muted count">{list.length} freelancer{list.length > 1 ? 's' : ''} found</p>
          <div className="grid f-grid">
            {list.map((f) => (
              <FreelancerCard key={f.slug} f={f} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
