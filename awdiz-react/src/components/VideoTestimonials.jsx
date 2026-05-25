import { useEffect, useRef } from 'react';
import './VideoTestimonials.css';

function VideoCard({ src, title }) {
  return (
    <div className="video-card">
      <div className="video-container">
        <span></span><span></span><span></span><span></span>
        <iframe src={src} title={title} loading="lazy" allowFullScreen></iframe>
      </div>
    </div>
  );
}

export default function VideoTestimonials() {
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="video-show" ref={ref}>
      <div className="video-show-page">
        <div className="video-show-page-left">
          <VideoCard
            src="https://www.youtube.com/embed/IIJZYSdVKF8"
            title="Full Stack Developer Course"
          />
          <VideoCard
            src="https://www.youtube.com/embed/xzGi_RZJR7o"
            title="Windows Admin Course"
          />
        </div>
        <div className="video-show-page-right">
          <div className="video-heading reveal">
            <p>Stats Tell You Numbers</p>
            <p>Students Tell You Real Stories</p>
            <p>Straight From the Heart of Alumni</p>
          </div>
          <div className="right-video-row">
            <VideoCard
              src="https://www.youtube.com/embed/unp_LCUqCtg"
              title="Windows Cloud Course"
            />
            <VideoCard
              src="https://www.youtube.com/embed/kxzp1WBKeaU"
              title="CCNA Course"
            />
            <VideoCard
              src="https://www.youtube.com/embed/E3Zgu2XfreY"
              title="Windows Course"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
