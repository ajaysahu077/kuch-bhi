import { useEffect, useRef } from 'react';
import Icon from '../components/Icon';
import './PlacementsPage.css';

const stats = [
  { icon: '🎓', value: '5000+', label: 'Students Placed' },
  { icon: '🏢', value: '300+', label: 'Partner Companies' },
  { icon: '💰', value: '₹5 LPA', label: 'Avg. Starting Salary' },
  { icon: '🏆', value: '12+', label: 'Years of Excellence' },
];

const stories = [
  { name: 'Sneha Patil', role: 'Full Stack Developer at Infosys', quote: 'Awdiz completely transformed my career. The training was hands-on and the placement team worked tirelessly until I got my dream job.', img: 'https://picsum.photos/seed/story1/100/100' },
  { name: 'Rohan Desai', role: 'Network Engineer at TCS', quote: 'I came as a fresher with no coding experience. Awdiz gave me the skills and confidence to crack interviews at top companies.', img: 'https://picsum.photos/seed/story2/100/100' },
  { name: 'Priya Mehta', role: 'UI UX Designer at Wipro', quote: 'The mock interview sessions and portfolio building workshops were game-changers. Highly recommend Awdiz!', img: 'https://picsum.photos/seed/story3/100/100' },
];

const companies = Array.from({ length: 12 }, (_, i) => `https://picsum.photos/seed/company${i + 1}/150/60`);

export default function PlacementsPage() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-up').forEach((e, i) => {
            setTimeout(() => e.classList.add('active'), i * 120);
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="placements-page">
      <section className="placement-hero">
        <div className="container">
          <h1>Our Placements</h1>
          <p>5000+ success stories and counting. Your career journey starts here.</p>
        </div>
      </section>

      <section className="placement-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div className="stat-card reveal-up" key={i}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="placement-process">
        <div className="container">
          <h2>Placement Process</h2>
          <div className="process-steps">
            <div className="p-step reveal-up">
              <div className="p-step-num">1</div>
              <h4>Skill Assessment</h4>
              <p>Evaluate your current skill level and identify areas for improvement.</p>
            </div>
            <div className="p-step reveal-up">
              <div className="p-step-num">2</div>
              <h4>Resume Building</h4>
              <p>Craft an ATS-optimized resume that highlights your strengths.</p>
            </div>
            <div className="p-step reveal-up">
              <div className="p-step-num">3</div>
              <h4>Mock Interviews</h4>
              <p>Practice with real-world interview scenarios and feedback.</p>
            </div>
            <div className="p-step reveal-up">
              <div className="p-step-num">4</div>
              <h4>Company Pool</h4>
              <p>Get access to our network of 300+ hiring partners.</p>
            </div>
            <div className="p-step reveal-up">
              <div className="p-step-num">5</div>
              <h4>Guaranteed Offer</h4>
              <p>Receive a job offer with written guarantee.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="placement-companies">
        <div className="container">
          <h2>Our Hiring Partners</h2>
          <div className="company-grid">
            {companies.map((src, i) => (
              <div className="company-logo" key={i}>
                <img src={src} alt={`Company ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="placement-stories" ref={ref}>
        <div className="container">
          <h2>Success Stories</h2>
          <div className="stories-grid">
            {stories.map((s, i) => (
              <div className="story-card reveal-up" key={i}>
                <div className="story-card-top">
                  <img src={s.img} alt={s.name} />
                  <div>
                    <h4>{s.name}</h4>
                    <p>{s.role}</p>
                  </div>
                </div>
                <p className="story-quote">"{s.quote}"</p>
                <div className="story-stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Icon id="star-filled" size={16} key={j} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
