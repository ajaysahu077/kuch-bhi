import Icon from './Icon';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Awdiz Institute</h4>
            <p>100% Job Guarantee IT Training Institute in Mumbai. Rated as Most Trusted Institute 2024 & 2025.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><Icon id="facebook" size={18} /></a>
              <a href="#" aria-label="Instagram"><Icon id="instagram" size={18} /></a>
              <a href="#" aria-label="LinkedIn"><Icon id="linkedin" size={18} /></a>
              <a href="#" aria-label="YouTube"><Icon id="youtube" size={18} /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Placements</a></li>
              <li><a href="#">Reviews</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Popular Courses</h4>
            <ul>
              <li><a href="#">Full Stack Developer</a></li>
              <li><a href="#">CCNA Training</a></li>
              <li><a href="#">Windows Administrator</a></li>
              <li><a href="#">Cyber Security</a></li>
              <li><a href="#">Digital Marketing</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li><Icon id="location" size={16} /> Mumbai, Bangalore</li>
              <li><Icon id="phone" size={16} /> +91 7678000695</li>
              <li><Icon id="mail" size={16} /> contact@awdiz.in</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {year} Awdiz Institute. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
