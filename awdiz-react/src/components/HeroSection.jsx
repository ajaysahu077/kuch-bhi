import { useEffect, useRef } from 'react';
import Icon from './Icon';
import './HeroSection.css';

export default function HeroSection() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((e) => e.classList.add('active'));
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="awdiz-homepage" ref={ref}>
      <div className="homePage">
        <div className="homepage-left">
          <div className="banner-section">
            <div className="banner-section-guarentee">
              <div className="stardiv">
                <Icon id="yellow_star" size={18} />
                <Icon id="yellow_star" size={18} />
                <Icon id="yellow_star" size={18} />
                <Icon id="yellow_star" size={18} />
                <Icon id="yellow_star" size={18} />
              </div>
              <p>Rated on Google Since 2013</p>
            </div>
            <h1 className="reveal">100% Job Guarantee Courses For Freshers</h1>
            <div className="impnew">
              <div className="blog-banner-btn"><span>Any Graduate</span></div>
              <div className="blog-banner-btn"><span>Any Year Passout</span></div>
            </div>
            <p className="reveal">
              With over 12 years of experience, Awdiz offers 100% job guaranteed courses for freshers
              and working professionals in India. Awarded as the Most Trusted IT Training Institute in Mumbai 2024 & 2025.
            </p>
            <a href="#job-guarantee" className="button-50">
              <span>Explore Courses</span>
              <Icon id="dadown" size={25} />
            </a>
          </div>
        </div>
        <div className="homepage-right reveal">
          <div className="banner-image">
            <img
              src="https://picsum.photos/seed/awdiz-hero/600/400"
              alt="Best IT Training Institute"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
