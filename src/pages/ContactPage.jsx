import './ContactPage.css';

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out to Oakora. An artisan will be in touch shortly.');
  };

  return (
    <div className="animate-fade pb-10">
      <div className="contact-hero">
        <div className="container">
          <span className="section-subtitle">Get In Touch</span>
          <h1 className="section-title" style={{ margin: 0 }}>Connect with Oakora</h1>
        </div>
      </div>

      <div className="container">
        <div className="contact-split">

          <div className="contact-form-side">
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Inquiries</h2>
            <p style={{ color: 'var(--color-secondary)', marginBottom: '3rem' }}>
              Whether you are looking for custom dimensions, material swatches, or general assistance, our team is directly available to assist you.
            </p>

            <form onSubmit={handleSubmit}>
              <input type="text" className="contact-input" placeholder="Your Name" required />
              <input type="email" className="contact-input" placeholder="Email Address" required />
              <div style={{ position: 'relative', marginTop: '1rem' }}>
                <textarea
                  className="contact-input"
                  placeholder="How can we help you?"
                  rows="4"
                  required
                  style={{ resize: 'none' }}
                />
              </div>
              <button type="submit" className="btn-solid" style={{ width: '100%', marginTop: '2rem' }}>
                Send Message
              </button>
            </form>
          </div>

          <div className="contact-info-side">
            <h3 style={{ fontSize: '2.5rem', marginBottom: '3rem', fontFamily: 'var(--font-heading)' }}>
              Visit the Studio.
            </h3>

            <div className="info-item">
              <h4>LOCATION</h4>
              <p>OAKORA FURNITURE, KUTTIPURAM<br />PALA BAZAR ,KUTHUPARAMBA</p>
            </div>

            <div className="info-item">
              <h4>CONTACT</h4>
              <p>inquiries@oakora.com<br />+91 8891922554 </p>
            </div>

            <div className="info-item">
              <h4>HOURS</h4>
              <p>Mon - Fri: 10am - 6pm<br />Also available on call .</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
