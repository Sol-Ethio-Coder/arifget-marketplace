export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="logo light">arif<span>get</span></p>
          <p>Demo marketplace built with the MERN stack. Sample names and data only.</p>
        </div>
        <p className="credit">
          Developer:{' '}
          <a href="https://sol-ethio-coder.netlify.app" target="_blank" rel="noopener noreferrer">
            Sol Ethio Coder
          </a>
        </p>
      </div>
    </footer>
  );
}
