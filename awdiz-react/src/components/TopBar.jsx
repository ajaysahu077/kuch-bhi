import Icon from './Icon';
import './TopBar.css';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-bar-inner">
        <div className="top-bar-left">
          <ul>
            <li><span role="img" aria-label="star">⭐</span> Rated on Google Since 2013 | 4.9 ★</li>
          </ul>
        </div>
        <div className="top-bar-right">
          <ul>
            <li><Icon id="phone" size={14} /> +91 7678000695</li>
            <li><Icon id="mail" size={14} /> contact@awdiz.in</li>
            <li className="button-li"><a href="#" className="glow-btn">Enquire Now</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
