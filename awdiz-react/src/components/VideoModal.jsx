import './VideoModal.css';

export default function VideoModal({ open, onClose }) {
  if (!open) return null;

  const handleOverlay = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay open" onClick={handleOverlay}>
      <div className="modal-content-box">
        <span className="modal-close" onClick={onClose}>&times;</span>
        <div className="modal-video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/opIxfZYhYAs"
            title="Awdiz Video"
            frameBorder="0"
            allowFullScreen
          />
        </div>
        <div className="modal-form-section">
          <h3>Placement Guarantee Hai To Form Bharne Mai Deri Kyun?</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Enter your Full Name" required />
            <input type="tel" placeholder="Enter your Phone Number" required />
            <input type="email" placeholder="Enter your Email" required />
            <select required defaultValue="">
              <option value="" disabled>Select Course</option>
              <option>Windows Administrator</option>
              <option>Full Stack Developer</option>
              <option>CCNA</option>
              <option>Hardware & Networking</option>
              <option>Cyber Security</option>
            </select>
            <button type="submit" className="submit-btn">Submit Form</button>
          </form>
        </div>
      </div>
    </div>
  );
}
