import Icon from '../components/Icon';
import './ContactPage.css';

const contactInfo = [
  { icon: 'phone', title: 'Call Us', value: '+91 7678000695', detail: 'Mon-Sat 9:00 AM - 8:00 PM' },
  { icon: 'mail', title: 'Email Us', value: 'contact@awdiz.in', detail: 'We reply within 24 hours' },
  { icon: 'location', title: 'Visit Us', value: 'Mumbai & Bangalore', detail: 'Book a campus tour' },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have questions? We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      <section className="contact-info">
        <div className="container">
          <div className="contact-cards">
            {contactInfo.map((c, i) => (
              <div className="contact-card" key={i}>
                <div className="contact-card-icon">
                  <Icon id={c.icon} size={28} />
                </div>
                <h3>{c.title}</h3>
                <p className="contact-value">{c.value}</p>
                <p className="contact-detail">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrapper">
              <h2>Send Us a Message</h2>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-row">
                  <input type="text" placeholder="Your Name" required />
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-row">
                  <input type="tel" placeholder="Your Phone" required />
                  <select defaultValue="">
                    <option value="" disabled>Select Course</option>
                    <option>Full Stack Developer</option>
                    <option>CCNA</option>
                    <option>Windows Administrator</option>
                    <option>Cyber Security</option>
                    <option>Digital Marketing</option>
                    <option>UI UX Design</option>
                    <option>Data Science & AI</option>
                  </select>
                </div>
                <textarea rows="5" placeholder="Your Message"></textarea>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
            <div className="contact-map-wrapper">
              <h2>Find Us</h2>
              <div className="contact-map">
                <iframe
                  title="Awdiz Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.116102865!2d72.741099!3d19.082197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edf1%3A0x5da4ed8f8d648c69!2sMumbai%2C+Maharashtra!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: 8 }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-social">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Follow Us</h2>
          <div className="contact-social-icons">
            <a href="#" aria-label="Facebook"><Icon id="facebook" size={24} /></a>
            <a href="#" aria-label="Instagram"><Icon id="instagram" size={24} /></a>
            <a href="#" aria-label="LinkedIn"><Icon id="linkedin" size={24} /></a>
            <a href="#" aria-label="YouTube"><Icon id="youtube" size={24} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
