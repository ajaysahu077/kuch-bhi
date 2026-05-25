import { useState } from 'react';
import Icon from './Icon';
import './JobGuaranteeCourses.css';

const courses = {
  software: [
    {
      title: 'Full Stack Developer Course in Mumbai',
      desc: 'Full Stack Developer Course with Placement Guarantee. Up to 5 LPA Salary Guarantee for Freshers.',
      hours: '400 Hours',
      schedule: 'Regular + Weekend',
      placements: '2000+ Placements',
      img: 'https://picsum.photos/seed/fullstack/373/260',
      bestseller: true,
    },
    {
      title: 'React JS Course with Placement',
      desc: 'React JS Course with Job Guarantee in Mumbai. Up to 3 LPA Salary Guarantee for Freshers.',
      hours: '300 Hours',
      schedule: 'Regular + Weekend',
      placements: '1500+ Placements',
      img: 'https://picsum.photos/seed/reactjs/373/260',
      bestseller: false,
    },
    {
      title: 'Python Developer Course with Placement',
      desc: 'Python Developer Course with Job Guarantee. Up to 4 LPA Salary Guarantee for Freshers.',
      hours: '350 Hours',
      schedule: 'Regular + Weekend',
      placements: '1200+ Placements',
      img: 'https://picsum.photos/seed/python/373/260',
      bestseller: false,
    },
  ],
  networking: [
    {
      title: 'CCNA Training in Mumbai',
      desc: 'CCNA Course with 100% Job Guarantee. Start your networking career with industry certification.',
      hours: '250 Hours',
      schedule: 'Regular + Weekend',
      placements: '3000+ Placements',
      img: 'https://picsum.photos/seed/ccna/373/260',
      bestseller: true,
    },
    {
      title: 'Hardware & Networking',
      desc: 'Complete hardware and networking course with placement assurance.',
      hours: '200 Hours',
      schedule: 'Regular + Weekend',
      placements: '1800+ Placements',
      img: 'https://picsum.photos/seed/hardware/373/260',
      bestseller: false,
    },
  ],
  cyber: [
    {
      title: 'Cyber Security Course',
      desc: 'Learn ethical hacking, network security, and vulnerability assessment.',
      hours: '300 Hours',
      schedule: 'Regular + Weekend',
      placements: '800+ Placements',
      img: 'https://picsum.photos/seed/cyber/373/260',
      bestseller: true,
    },
  ],
  digital: [
    {
      title: 'Digital Marketing Course',
      desc: 'Master SEO, SEM, social media marketing, and analytics.',
      hours: '200 Hours',
      schedule: 'Regular + Weekend',
      placements: '1000+ Placements',
      img: 'https://picsum.photos/seed/digital/373/260',
      bestseller: false,
    },
  ],
  uiux: [
    {
      title: 'UI UX Design Course',
      desc: 'Learn user interface design, prototyping, and user experience principles.',
      hours: '250 Hours',
      schedule: 'Regular + Weekend',
      placements: '600+ Placements',
      img: 'https://picsum.photos/seed/uiux/373/260',
      bestseller: false,
    },
  ],
  datascience: [
    {
      title: 'Data Science & AI Course',
      desc: 'Learn data analysis, machine learning, and artificial intelligence.',
      hours: '400 Hours',
      schedule: 'Regular + Weekend',
      placements: '500+ Placements',
      img: 'https://picsum.photos/seed/datascience/373/260',
      bestseller: true,
    },
  ],
};

export default function JobGuaranteeCourses() {
  const [activeTab, setActiveTab] = useState('software');

  const tabs = [
    { key: 'software', label: 'Software' },
    { key: 'networking', label: 'Networking' },
    { key: 'cyber', label: 'Cyber Security' },
    { key: 'digital', label: 'Digital Marketing' },
    { key: 'uiux', label: 'UI UX Design' },
    { key: 'datascience', label: 'Data Science & AI' },
  ];

  const activeCourses = courses[activeTab] || [];

  return (
    <section className="job-guarantee-program" id="job-guarantee">
      <div className="container">
        <h3>Job Guarantee Courses at Awdiz</h3>
        <p className="summary">
          These are the <b>most trending courses in India</b>. Candidates enrolling in any of the
          trainings are assured by Awdiz of immediate placement upon course completion.
        </p>
        <div className="guarantee-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="job-courses-grid">
          {activeCourses.map((course, idx) => (
            <div className="course-card" key={idx}>
              <img src={course.img} alt={course.title} loading="lazy" />
              <div className="course-card-body">
                <h4>{course.title}</h4>
                <p>{course.desc}</p>
                <div className="course-meta">
                  <span><Icon id="time" size={14} /> {course.hours}</span>
                  <span><Icon id="calendar" size={14} /> {course.schedule}</span>
                </div>
                <div className="course-footer">
                  <span className="placements">
                    <Icon id="certificate" size={14} /> {course.placements}
                  </span>
                  <a href="#" className="course-cta">Let's Go →</a>
                </div>
              </div>
              {course.bestseller && <div className="popular-badge">Best Seller</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
