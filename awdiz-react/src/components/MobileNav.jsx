import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import './MobileNav.css';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen((prev) => {
      document.body.style.overflow = prev ? '' : 'hidden';
      return !prev;
    });
  };

  const closeNav = () => {
    setOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <div id="mobile-navigation">
      <div className="mobile-navbar">
        <div className="mobile-nav">
          <div className="moblie-nav-left">
            <Link to="/" onClick={closeNav}>
              <img src="https://picsum.photos/seed/awdiz-logo-mobile/142/56" alt="Awdiz" />
            </Link>
          </div>
          <div className="moblie-nav-right">
            <a href="tel:+917678000695" className="mobile-nav-right-one">
              <Icon id="phone" size={16} /> Call Now
            </a>
            <div className="mobile-nav-right-two" onClick={handleToggle}>
              <Icon id="menu" size={28} />
            </div>
          </div>
        </div>
      </div>

      <div className={`mobile-hamburg-overlay ${open ? 'open' : ''}`}>
        <div className="mobile-hamburg-header">
          <Link to="/" onClick={closeNav}>
            <img src="https://picsum.photos/seed/awdiz-logo-mobile/142/56" alt="Awdiz" />
          </Link>
          <div onClick={handleToggle}>
            <Icon id="close" size={28} />
          </div>
        </div>
        <div className="mobile-hamburg-menu">
          <ul>
            <li><Link to="/about" onClick={closeNav}>About Awdiz</Link></li>
            <li><Link to="/placements" onClick={closeNav}>Placements</Link></li>
            <li><Link to="/reviews" onClick={closeNav}>Reviews</Link></li>
            <li><Link to="/blog" onClick={closeNav}>Blog</Link></li>
            <li><Link to="/contact" onClick={closeNav}>Contact</Link></li>
          </ul>
          <div className="mobile-courses-heading">Our Courses</div>
          <ul className="mobile-courses-list">
            <li><Link to="/" onClick={closeNav}>Full Stack Developer</Link></li>
            <li><Link to="/" onClick={closeNav}>React JS</Link></li>
            <li><Link to="/" onClick={closeNav}>Python Developer</Link></li>
            <li><Link to="/" onClick={closeNav}>Windows Administrator</Link></li>
            <li><Link to="/" onClick={closeNav}>CCNA</Link></li>
            <li><Link to="/" onClick={closeNav}>Hardware & Networking</Link></li>
            <li><Link to="/" onClick={closeNav}>Cyber Security</Link></li>
            <li><Link to="/" onClick={closeNav}>Digital Marketing</Link></li>
            <li><Link to="/" onClick={closeNav}>UI UX Design</Link></li>
            <li><Link to="/" onClick={closeNav}>Data Science & AI</Link></li>
          </ul>
          <div className="mobile-hamburg-contact">
            <a href="tel:+917678000695" className="mobile-call-btn">
              <Icon id="phone" size={18} /> +91 7678000695
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
