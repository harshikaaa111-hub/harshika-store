import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>Harshika Fashion Store ✨</h2>

          <p>
            Timeless fashion designed to inspire confidence,
            elegance, and everyday luxury.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">Collections</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📧 support@harshikafashion.com</p>
          <p>📞 +91 9099581110</p>
          <p>📍 Gujarat, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Harshika Fashion Store. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;