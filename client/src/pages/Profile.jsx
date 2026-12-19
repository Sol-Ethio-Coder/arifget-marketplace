import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar.jsx';
import { getFreelancer } from '../api.js';
import { etb } from '../format.js';

export default function Profile() {
  const { slug } = useParams();
  const [f, setF] = useState(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setF(null);
    setError('');
    getFreelancer(slug).then(setF).catch((e) => setError(e.message));
    window.scrollTo(0, 0);
  }, [slug]);

  if (error)
    return (
      <div className="container empty">
        <h1>Freelancer not found</h1>
        <Link to="/freelancers" className="btn btn-outline">Back to freelancers</Link>
      </div>
    );
  if (!f) return <div className="container page muted">Loading profile…</div>;

  return (
    <div className="container page">
      <Link to="/freelancers" className="back">← All freelancers</Link>
      <div className="profile">
        <div className="profile-main">
          <div className="profile-head">
            <Avatar name={f.name} color={f.color} src={f.photo} size={120} className="round profile-photo" />
            <div>
              <h1>{f.name}</h1>
              <p className="lead-sm">{f.title}</p>
              <p className="muted">{f.location} · Replies {f.responseTime.toLowerCase()}</p>
            </div>
          </div>

          <ul className="stats">
            <li><strong>★ {f.rating.toFixed(1)}</strong><span>{f.reviews} reviews</span></li>
            <li><strong>{f.jobsCompleted}</strong><span>jobs completed</span></li>
            <li><strong>{etb(f.hourlyRate)}</strong><span>per hour</span></li>
          </ul>

          <h2>About</h2>
          <p className="bio">{f.bio}</p>

          <h2>Skills</h2>
          <ul className="chips">{f.skills.map((s) => <li key={s}>{s}</li>)}</ul>

          <h2>Languages</h2>
          <p>{f.languages.join(', ')}</p>

          <h2>Services</h2>
          <div className="services">
            {f.services.map((s) => (
              <div className="service" key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.description}</p>
                </div>
                <strong>From {etb(s.price)}</strong>
              </div>
            ))}
          </div>
        </div>

        <aside className="card contact">
          <h3>Contact {f.name.split(' ')[0]}</h3>
          {sent ? (
            <p className="success">Message sent. This is a demo, so no email was delivered.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label>Your name<input required placeholder="Your name" /></label>
              <label>Email<input required type="email" placeholder="you@example.com" /></label>
              <label>Project details<textarea required rows="4" placeholder="What do you need done?" /></label>
              <button className="btn btn-saffron" type="submit">Send message</button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
