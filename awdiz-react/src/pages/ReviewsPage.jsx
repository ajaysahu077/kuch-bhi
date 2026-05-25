import { useEffect, useRef } from 'react';
import Icon from '../components/Icon';
import './ReviewsPage.css';

const platforms = [
  { name: 'Google', rating: '4.9', reviews: '1200+', img: 'https://picsum.photos/seed/google-reviews/104/80', color: '#4285F4' },
  { name: 'AmbitionBox', rating: '4.8', reviews: '800+', img: 'https://picsum.photos/seed/ambition-box/104/80', color: '#0F4C81' },
  { name: 'Trustpilot', rating: '4.7', reviews: '500+', img: 'https://picsum.photos/seed/trustpilot/104/80', color: '#00b67a' },
];

const testimonials = [
  { name: 'Ankita Joshi', course: 'Full Stack Developer', text: 'The best decision I ever made. Awdiz not only taught me coding but also how to think like a developer. The placement team was with me every step of the way.', img: 'https://picsum.photos/seed/test1/100/100' },
  { name: 'Vikram Singh', course: 'CCNA', text: 'I was struggling to find a job after graduation. Awdiz gave me the technical skills and interview preparation I needed. Got placed within 2 weeks of course completion!', img: 'https://picsum.photos/seed/test2/100/100' },
  { name: 'Neha Agarwal', course: 'Digital Marketing', text: 'The practical approach to teaching at Awdiz is fantastic. Live projects, real campaigns, and expert guidance. I now work as a Digital Marketing Manager.', img: 'https://picsum.photos/seed/test3/100/100' },
  { name: 'Siddharth Rao', course: 'Windows Administrator', text: 'Awdiz has the most dedicated trainers I have ever seen. They go above and beyond to make sure every student understands the concepts. Highly recommended!', img: 'https://picsum.photos/seed/test4/100/100' },
  { name: 'Kavita Sharma', course: 'UI UX Design', text: 'Transitioned from non-tech to UI UX designer thanks to Awdiz. The portfolio-building sessions and design critiques were incredibly helpful.', img: 'https://picsum.photos/seed/test5/100/100' },
  { name: 'Arun Patel', course: 'Cyber Security', text: 'The cyber security course at Awdiz is comprehensive and up-to-date. Hands-on labs and real-world scenarios prepared me well for the industry.', img: 'https://picsum.photos/seed/test6/100/100' },
];

export default function ReviewsPage() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-up').forEach((e, i) => {
            setTimeout(() => e.classList.add('active'), i * 100);
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="reviews-page">
      <section className="reviews-hero">
        <div className="container">
          <h1>What Our Students Say</h1>
          <p>Real reviews from real students who transformed their careers with Awdiz.</p>
        </div>
      </section>

      <section className="reviews-platforms">
        <div className="container">
          <div className="platform-cards">
            {platforms.map((p, i) => (
              <div className="platform-card reveal-up" key={i}>
                <img src={p.img} alt={p.name} />
                <div className="platform-stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Icon id="star-filled" size={20} key={j} />
                  ))}
                </div>
                <div className="platform-rating">{p.rating} / 5.0</div>
                <div className="platform-reviews">{p.reviews} Reviews</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-testimonials" ref={ref}>
        <div className="container">
          <h2>Student Testimonials</h2>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card reveal-up" key={i}>
                <div className="testimonial-header">
                  <img src={t.img} alt={t.name} />
                  <div>
                    <h4>{t.name}</h4>
                    <span>{t.course}</span>
                  </div>
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Icon id="star-filled" size={14} key={j} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Ready to Write Your Success Story?</h2>
          <a href="#/" className="reviews-cta-btn" onClick={(e) => e.preventDefault()}>Enroll Now</a>
        </div>
      </section>
    </main>
  );
}
