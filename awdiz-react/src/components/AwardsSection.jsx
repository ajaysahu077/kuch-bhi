import { useEffect, useRef } from 'react';
import './AwardsSection.css';

const JagaBar = () => (
  <div className="jaga-bars">
    {Array.from({ length: 12 }).map((_, i) => (
      <span className="jaga" key={i}></span>
    ))}
  </div>
);

export default function AwardsSection() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelector('.reveal')?.classList.add('active');
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="celeb-class" ref={ref}>
      <div className="celeb-top">
        <JagaBar />
        <p className="celeb-text reveal">4x Award-Winning IT Training Institute (2024–2025) | The Trusted Choice for 2026</p>
        <JagaBar />
      </div>
      <img
        className="mbl-image"
        src="https://picsum.photos/seed/awards-mobile/566/362"
        alt="Awards Mobile"
        loading="lazy"
      />
      <img
        className="desktop-image"
        src="https://picsum.photos/seed/awards-desktop/1850/570"
        alt="Awards Desktop"
        loading="lazy"
      />
    </section>
  );
}
