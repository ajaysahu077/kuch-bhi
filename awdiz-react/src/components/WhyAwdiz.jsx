import { useEffect, useRef } from 'react';
import './WhyAwdiz.css';

const items = [
  { icon: '🏆', title: '12+ Years Experience', desc: 'Trusted by thousands of students since 2013.' },
  { icon: '💼', title: '100% Job Guarantee', desc: 'Written job guarantee for every enrolled student.' },
  { icon: '👨‍🏫', title: 'Expert Trainers', desc: 'Learn from certified industry professionals.' },
  { icon: '📊', title: '5000+ Placements', desc: 'Proven track record of successful placements.' },
  { icon: '💳', title: 'Interest Free Loans', desc: 'Flexible payment options with bank loans.' },
  { icon: '🔄', title: 'Lifetime Access', desc: 'Free course updates and lifetime learning access.' },
];

export default function WhyAwdiz() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal-up').forEach((e, i) => {
            setTimeout(() => e.classList.add('active'), i * 120);
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="why-awdiz" ref={ref}>
      <div className="container">
        <h3>Why Awdiz Institute?</h3>
        <div className="why-grid">
          {items.map((item, i) => (
            <div className="why-card reveal-up" key={i}>
              <div className="why-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
