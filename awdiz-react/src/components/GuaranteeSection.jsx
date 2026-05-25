import { useEffect, useRef } from 'react';
import Icon from './Icon';
import './GuaranteeSection.css';

export default function GuaranteeSection({ onPlay }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal-left, .reveal-right').forEach((e) => e.classList.add('active'));
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="guarentee" ref={ref}>
      <div className="container">
        <div className="guarentee-page">
          <div className="guarentee-image reveal-left">
            <img
              src="https://picsum.photos/seed/awdiz-placement/500/400"
              alt="Placement Records"
              loading="lazy"
            />
            <div className="news-content">
              <a href="/" onClick={(e) => { e.preventDefault(); onPlay(); }} aria-label="Play Video">
                <div className="circle-play-record pulse-glow">
                  <Icon id="playbtn" size={20} style={{ filter: 'none' }} />
                </div>
              </a>
            </div>
          </div>
          <div className="guarentee-content reveal-right">
            <h2>Awdiz's Pledge: Job Success for Every Graduate!</h2>
            <p>
              We take pride in offering courses with <b>Interest Free Bank Loans</b> and a 100% Job Guarantee.
              Our commitment to providing <b>100% Job Guarantee courses after graduation</b> sets us apart.
            </p>
            <div className="guarentee-rating">
              <div className="guarentee-rating-container">
                <img src="https://picsum.photos/seed/ambition-box/104/80" alt="Ambition Box" loading="lazy" />
              </div>
              <div className="guarentee-rating-container">
                <img src="https://picsum.photos/seed/google-reviews/104/80" alt="Google Reviews" loading="lazy" />
              </div>
              <div className="guarentee-rating-container">
                <img src="https://picsum.photos/seed/trustpilot/104/80" alt="Trustpilot" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
