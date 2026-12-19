import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import FreelancerCard from '../components/FreelancerCard.jsx';
import Avatar from '../components/Avatar.jsx';
import { getCategories, getFreelancers } from '../api.js';

export default function Home() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getCategories(), getFreelancers()])
      .then(([c, f]) => {
        setCategories(c);
        setFeatured(f.slice(0, 3));
      })
      .catch(() => setError('We could not load the data. Please refresh the page.'));
  }, []);

  const goSearch = (q) => navigate(`/freelancers${q ? `?q=${encodeURIComponent(q)}` : ''}`);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Welcome to Arifget. Hire Ethiopian talent you can trust.</h1>
            <p className="lead">
              Browse skilled freelancers, compare services and prices, and start your project in minutes.
            </p>
            <SearchBar big onSearch={goSearch} placeholder="Try “React”, “logo” or “Bahir Dar”" />
            <p className="hero-tags">
              Popular:
              {['Logo design', 'Translation', 'Flutter', 'SEO'].map((t) => (
                <button key={t} onClick={() => goSearch(t)}>{t}</button>
              ))}
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            {featured.slice(0, 3).map((f, i) => (
              <div key={f.slug} className={`hero-card hc${i}`}>
                <Avatar name={f.name} color={f.color} src={f.photo} className="cover" />
                <div className="hero-cap">
                  <strong>{f.name}</strong>
                  <span>{f.title}</span>
                  <em>★ {f.rating.toFixed(1)} · {f.reviews} reviews</em>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <h2>Browse by service</h2>
          <p className="muted section-sub">Pick a category to see freelancers who do that work.</p>
          <div className="grid cat-grid">
            {categories.map((c) => (
              <Link key={c.id} to={`/freelancers?category=${c.id}`} className="cat">
                <span className="cat-icon" aria-hidden="true">{c.icon}</span>
                <h3>{c.name}</h3>
                <p className="muted">{c.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-row">
            <div>
              <h2>Top-rated freelancers</h2>
              <p className="muted section-sub">Verified sample profiles for this demo.</p>
            </div>
            <Link to="/freelancers" className="btn btn-outline">See all freelancers</Link>
          </div>
          {error && <p className="error">{error}</p>}
          <div className="grid f-grid">
            {featured.map((f) => (
              <FreelancerCard key={f.slug} f={f} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container steps">
          <div>
            <h3>Search</h3>
            <p className="muted">Describe the work or pick a category.</p>
          </div>
          <div>
            <h3>Compare</h3>
            <p className="muted">Check ratings, services and hourly rates.</p>
          </div>
          <div>
            <h3>Hire</h3>
            <p className="muted">Open a profile and contact the freelancer.</p>
          </div>
        </div>
      </section>
    </>
  );
}
