import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={close}>
          <img src="/images/logo-mark.svg" alt="" width="36" height="36" />
          <b>arif<span>get</span></b>
        </Link>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/freelancers" onClick={close}>Find freelancers</NavLink>
          <a href="/#categories" onClick={close}>Categories</a>
          <Link to="/freelancers" className="btn btn-saffron" onClick={close}>Hire now</Link>
        </nav>
      </div>
    </header>
  );
}
