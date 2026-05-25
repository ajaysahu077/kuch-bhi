import { useEffect, useRef } from 'react';
import './AboutPage.css';

const milestones = [
  { year: '2013', title: 'Founded', desc: 'Awdiz Institute established in Mumbai.' },
  { year: '2015', title: '500 Placements', desc: 'First major milestone achieved.' },
  { year: '2018', title: 'Expansion', desc: 'Opened Bangalore campus.' },
  { year: '2020', title: 'Online Learning', desc: 'Launched virtual classroom platform.' },
  { year: '2024', title: 'Award Winner', desc: 'Most Trusted IT Training Institute Mumbai.' },
  { year: '2025', title: '5000+ Alumni', desc: 'Continuing to shape IT careers.' },
];

const team = [
  { name: 'Rajesh Kumar', role: 'Founder & CEO', img: 'https://picsum.photos/seed/team1/200/200' },
  { name: 'Priya Sharma', role: 'Head of Training', img: 'https://picsum.photos/seed/team2/200/200' },
  { name: 'Amit Verma', role: 'Placement Head', img: 'https://picsum.photos/seed/team3/200/200' },
];

export default function AboutPage() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-up').forEach((e, i) => {
            setTimeout(() => e.classList.add('active'), i * 150);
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
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>About Awdiz Institute</h1>
          <p>Empowering careers through quality IT education since 2013.</p>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content reveal-up">
              <h2>Our Story</h2>
              <p>Awdiz Institute was founded in 2013 with a single mission — to bridge the gap between academic education and industry requirements. Over the past 12+ years, we have trained and placed thousands of students across India's top IT companies.</p>
              <p>With campuses in Mumbai and Bangalore, we offer 100% job-guaranteed courses in software development, networking, cybersecurity, and digital marketing. Our experienced faculty and dedicated placement team ensure every student achieves their career goals.</p>
            </div>
            <div className="story-image reveal-up">
              <img src="https://picsum.photos/seed/about-story/600/400" alt="Awdiz Institute" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="container">
          <div className="mission-cards">
            <div className="mission-card reveal-up">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To provide accessible, industry-relevant IT training that guarantees career success for every student.</p>
            </div>
            <div className="mission-card reveal-up">
              <div className="mission-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>To be India's most trusted IT training institute, known for transforming lives through education.</p>
            </div>
            <div className="mission-card reveal-up">
              <div className="mission-icon">💎</div>
              <h3>Our Values</h3>
              <p>Integrity, excellence, innovation, and a student-first approach in everything we do.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-milestones" ref={ref}>
        <div className="container">
          <h2>Our Journey</h2>
          <div className="milestones-grid">
            {milestones.map((m, i) => (
              <div className="milestone-card reveal-up" key={i}>
                <div className="milestone-year">{m.year}</div>
                <h4>{m.title}</h4>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {team.map((t, i) => (
              <div className="team-card reveal-up" key={i}>
                <img src={t.img} alt={t.name} loading="lazy" />
                <h4>{t.name}</h4>
                <p>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
