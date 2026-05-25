import { useRef } from 'react';
import './OurCourses.css';

const courses = [
  { title: 'Angular Development', desc: 'Build dynamic single-page applications with Angular.', hours: '120 Hours', img: 'https://picsum.photos/seed/angular/300/200' },
  { title: 'React Native', desc: 'Cross-platform mobile app development with React Native.', hours: '150 Hours', img: 'https://picsum.photos/seed/react-native/300/200' },
  { title: 'Node.js Backend', desc: 'Server-side JavaScript with Node.js and Express.', hours: '100 Hours', img: 'https://picsum.photos/seed/nodejs/300/200' },
  { title: 'AWS Cloud', desc: 'Cloud computing with Amazon Web Services.', hours: '80 Hours', img: 'https://picsum.photos/seed/aws/300/200' },
  { title: 'DevOps', desc: 'CI/CD pipelines, Docker, Kubernetes and more.', hours: '120 Hours', img: 'https://picsum.photos/seed/devops/300/200' },
  { title: 'Java Full Stack', desc: 'Enterprise applications with Java Spring Boot.', hours: '200 Hours', img: 'https://picsum.photos/seed/java/300/200' },
];

export default function OurCourses() {
  const scrollRef = useRef(null);

  const handleMouseDown = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    const startX = e.pageX - el.offsetLeft;
    const scrollLeft = el.scrollLeft;
    const onMove = (ev) => {
      ev.preventDefault();
      el.scrollLeft = scrollLeft - (ev.pageX - el.offsetLeft - startX) * 2;
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      el.style.cursor = 'grab';
    };
    el.style.cursor = 'grabbing';
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  return (
    <section className="our-courses">
      <div className="container">
        <h3>Explore Our Popular Courses</h3>
        <div className="our-courses-summary">
          <p>Choose from industry-relevant courses designed to kickstart your IT career with 100% placement assistance.</p>
        </div>
        <div className="courses-carousel-wrapper">
          <div className="courses-scroll" ref={scrollRef} onMouseDown={handleMouseDown}>
            {courses.map((c, i) => (
              <div className="course-carousel-item" key={i}>
                <img src={c.img} alt={c.title} loading="lazy" />
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
                <span className="course-duration">{c.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
