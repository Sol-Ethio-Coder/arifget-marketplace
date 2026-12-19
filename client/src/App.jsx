import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Freelancers from './pages/Freelancers.jsx';
import Profile from './pages/Profile.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/freelancers" element={<Freelancers />} />
          <Route path="/freelancers/:slug" element={<Profile />} />
          <Route
            path="*"
            element={
              <div className="container empty">
                <h1>Page not found</h1>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
