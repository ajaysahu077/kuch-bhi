import { useEffect, useRef } from 'react';
import './TrainingProcess.css';

const steps = [
  { num: '01', title: 'Career Counseling', desc: 'Understand your goals and choose the right course.' },
  { num: '02', title: 'Enroll & Start', desc: 'Easy enrollment with flexible payment options.' },
  { num: '03', title: 'Expert Training', desc: 'Learn from industry experts with hands-on projects.' },
  { num: '04', title: 'Mock Interviews', desc: 'Prepare with real-world mock interview sessions.' },
  { num: '05', title: 'Get Placed', desc: '100% job placement assistance upon completion.' },
  { num: '06', title: 'Career Growth', desc: 'Ongoing support for career advancement.' },
];

export default function TrainingProcess() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal-up').forEach((e, i) => {
            setTimeout(() => e.classList.add('active'), i * 150);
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
    <section className="training-process" ref={ref}>
      <div className="container">
        <h3>How Awdiz Training Works</h3>
        <div className="training-steps">
          {steps.map((s, i) => (
            <div className="training-box reveal-up" key={i}>
              <div className="step-num">{s.num}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
