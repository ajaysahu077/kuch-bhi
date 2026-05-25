import { useEffect, useRef } from 'react';
import './PlacementPartners.css';

const seeding = (i) => `https://picsum.photos/seed/partner${i}/150/60`;

export default function PlacementPartners() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let id;
    const scroll = () => {
      el.scrollLeft += 0.5;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth) el.scrollLeft = 0;
      id = requestAnimationFrame(scroll);
    };
    id = requestAnimationFrame(scroll);

    const onEnter = () => cancelAnimationFrame(id);
    const onLeave = () => { id = requestAnimationFrame(scroll); };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(id);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section className="placement-partners">
      <div className="container">
        <h3>Our Placement Partners</h3>
        <div className="partners-scroll" ref={ref}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div className="partner-logo" key={i}>
              <img src={seeding(i + 1)} alt={`Partner ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
