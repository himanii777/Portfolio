// src/components/Footer.jsx
const Footer = () => (
  <footer className="footer">
    <div className="wrap footer__inner">
      <span className="footer__brand">
        <img src="/cat.png" alt="" />
        LoRA The Explorer
      </span>
      <span>© {new Date().getFullYear()} Himani Paudayal</span>
    </div>
  </footer>
);

export default Footer;
