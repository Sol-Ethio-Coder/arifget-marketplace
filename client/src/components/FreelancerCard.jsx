import { Link } from 'react-router-dom';
import Avatar from './Avatar.jsx';
import { etb } from '../format.js';

export default function FreelancerCard({ f }) {
  return (
    <article className="card f-card">
      <div className="f-head">
        <Avatar name={f.name} color={f.color} />
        <div>
          <h3>{f.name}</h3>
          <p className="muted">{f.title}</p>
        </div>
      </div>
      <p className="f-meta">
        <strong>★ {f.rating.toFixed(1)}</strong> ({f.reviews} reviews) · {f.location}
      </p>
      <ul className="chips">
        {f.skills.slice(0, 3).map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="f-foot">
        <p>
          <strong>{etb(f.hourlyRate)}</strong> <span className="muted">/ hour</span>
        </p>
        <Link to={`/freelancers/${f.slug}`} className="btn btn-outline">View profile</Link>
      </div>
    </article>
  );
}
