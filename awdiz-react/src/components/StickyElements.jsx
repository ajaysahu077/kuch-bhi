import { useState, useEffect } from 'react';
import Icon from './Icon';
import './StickyElements.css';

export default function StickyElements() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="sticky-footer-mobile">
        <a href="tel:+917678000695" className="sticky-footer-btn first">
          <Icon id="phone" size={16} /> Call Now
        </a>
        <a href="#" className="sticky-footer-btn" onClick={(e) => e.preventDefault()}>
          <Icon id="mail" size={16} /> Enquire
        </a>
      </div>

      <a href="/" id="quick-enquiry" onClick={(e) => e.preventDefault()}>
        <Icon id="check" size={18} /> Quick Enquiry
      </a>

      <a
        href="/"
        id="back-to-top"
        className={visible ? 'visible' : ''}
        onClick={scrollTop}
        aria-label="Back to top"
      >
        <Icon id="arrow-up" size={20} />
      </a>
    </>
  );
}
