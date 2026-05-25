import { Link } from 'react-router-dom';
import Icon from './Icon';
import './DesktopNav.css';

export default function DesktopNav() {
  return (
    <header className="desktop-nav">
      <nav className="nav">
        <div className="navmenu">
          <div className="navone">
            <Link to="/" className="navlogo">
              <img
                src="https://picsum.photos/seed/awdiz-logo/142/56"
                alt="Awdiz Logo"
                height="56"
                width="142"
              />
            </Link>
          </div>
          <div className="navtwo">
            <ul>
              <li className="navtwo-courses">
                <span className="navcourses">
                  <span>All Courses</span>
                  <Icon id="dadown" size={16} style={{ marginLeft: 6 }} />
                </span>
                <div className="mega-menu">
                  <div className="mega-menu-content">
                    <div className="mega-left">
                      <h3>Job Guarantee Programs</h3>
                      <ul>
                        <li><Link to="/">Full Stack Developer</Link></li>
                        <li><Link to="/">React JS</Link></li>
                        <li><Link to="/">Python Developer</Link></li>
                        <li><Link to="/">Java Developer</Link></li>
                        <li><Link to="/">Windows Administrator</Link></li>
                      </ul>
                    </div>
                    <div className="mega-mid">
                      <h3>Networking</h3>
                      <ul>
                        <li><Link to="/">CCNA</Link></li>
                        <li><Link to="/">CCNP</Link></li>
                        <li><Link to="/">Hardware & Networking</Link></li>
                        <li><Link to="/">Linux Administration</Link></li>
                        <li><Link to="/">AWS / Azure</Link></li>
                      </ul>
                    </div>
                    <div className="mega-right">
                      <h3>Other Courses</h3>
                      <ul>
                        <li><Link to="/">Cyber Security</Link></li>
                        <li><Link to="/">Digital Marketing</Link></li>
                        <li><Link to="/">UI UX Design</Link></li>
                        <li><Link to="/">Data Science & AI</Link></li>
                        <li><Link to="/">Machine Learning</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/placements">Placements</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
