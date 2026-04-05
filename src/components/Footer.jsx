import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3 className="footer-logo">
            Brew <span>&</span> Co.
          </h3>
          <p>Handcrafted coffee, freshly roasted daily.</p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#hero">Home</a>
            <a href="#menu">Menu</a>
            <a href="#location">Location</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="mailto:hello@brewandco.com">Email Us</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider" />
          <div className="footer-bottom-content">
            <p>© {year} Brew & Co. All rights reserved.</p>
            <p className="footer-tagline">Made with ☕ and love</p>
          </div>
        </div>
      </div>

      {/* Decorative beans */}
      <div className="footer-bean footer-bean--1" />
      <div className="footer-bean footer-bean--2" />
      <div className="footer-bean footer-bean--3" />
    </footer>
  );
}
