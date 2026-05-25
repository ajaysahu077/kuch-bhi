import { useState } from 'react';
import './BlogPage.css';

const categories = ['All', 'Career Advice', 'Technology', 'Placement Tips', 'Industry Trends'];

const allPosts = [
  { title: 'How to Land Your First IT Job in 2026', cat: 'Career Advice', excerpt: 'Discover the essential steps to kickstart your IT career with a job guarantee program.', date: 'May 15, 2026', img: 'https://picsum.photos/seed/blog1/400/250' },
  { title: 'Top 5 Programming Languages to Learn in 2026', cat: 'Technology', excerpt: 'Stay ahead of the curve with these in-demand programming languages for the coming year.', date: 'May 10, 2026', img: 'https://picsum.photos/seed/blog2/400/250' },
  { title: 'CCNA vs CompTIA: Which Certification is Right for You?', cat: 'Technology', excerpt: 'Compare two of the most popular networking certifications and choose the best path.', date: 'May 5, 2026', img: 'https://picsum.photos/seed/blog3/400/250' },
  { title: 'Ace Your Technical Interview: A Complete Guide', cat: 'Placement Tips', excerpt: 'Prepare for technical interviews with proven strategies and common question patterns.', date: 'Apr 28, 2026', img: 'https://picsum.photos/seed/blog4/400/250' },
  { title: 'The Future of Cybersecurity Jobs in India', cat: 'Industry Trends', excerpt: 'Explore the growing demand for cybersecurity professionals and how to enter the field.', date: 'Apr 20, 2026', img: 'https://picsum.photos/seed/blog5/400/250' },
  { title: 'Resume Tips for Freshers: Stand Out to Recruiters', cat: 'Career Advice', excerpt: 'Learn how to craft a compelling resume that gets you noticed by top employers.', date: 'Apr 12, 2026', img: 'https://picsum.photos/seed/blog6/400/250' },
  { title: 'Why 100% Job Guarantee Courses Are Worth It', cat: 'Career Advice', excerpt: 'Understand the value of job guarantee programs and how they reduce career risk.', date: 'Apr 5, 2026', img: 'https://picsum.photos/seed/blog7/400/250' },
  { title: 'Full Stack Developer Salary Trends in Mumbai', cat: 'Industry Trends', excerpt: 'Analyze current salary trends for Full Stack Developers in the Mumbai job market.', date: 'Mar 28, 2026', img: 'https://picsum.photos/seed/blog8/400/250' },
  { title: 'How Mock Interviews Boost Your Confidence', cat: 'Placement Tips', excerpt: 'Discover how mock interview sessions can dramatically improve your interview performance.', date: 'Mar 20, 2026', img: 'https://picsum.photos/seed/blog9/400/250' },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visible, setVisible] = useState(6);

  const filtered = activeCategory === 'All'
    ? allPosts
    : allPosts.filter((p) => p.cat === activeCategory);

  const displayed = filtered.slice(0, visible);

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <h1>Our Blog</h1>
          <p>Insights, tips, and guides to accelerate your IT career.</p>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`blog-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => { setActiveCategory(cat); setVisible(6); }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {displayed.map((post, i) => (
              <article className="blog-card" key={i}>
                <div className="blog-card-img">
                  <img src={post.img} alt={post.title} loading="lazy" />
                </div>
                <div className="blog-card-body">
                  <span className="blog-category">{post.cat}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-card-footer">
                    <span className="blog-date">{post.date}</span>
                    <a href="/" className="blog-read-more" onClick={(e) => e.preventDefault()}>
                      Read More →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visible < filtered.length && (
            <div className="blog-load-more" style={{ textAlign: 'center', marginTop: 40 }}>
              <button className="load-more-btn" onClick={() => setVisible((v) => v + 3)}>
                Load More Posts
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
