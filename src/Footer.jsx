import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <span>© {new Date().getFullYear()} LOGO NAME. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
