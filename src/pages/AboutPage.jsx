import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="animate-fade pb-10">
      <div className="about-hero">
        <div className="container">
          <span className="section-subtitle" style={{ color: '#E8DED3' }}>Our Heritage</span>
          <h1 className="section-title" style={{ margin: 0, color: '#fff' }}>About Oakora</h1>
        </div>
      </div>

      <section className="container my-section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1000&q=80" 
              alt="Oakora Furniture Workshop" 
              className="story-image"
              style={{ width: '100%', height: 'auto' }} 
            />
          </div>
          <div>
            <span className="section-subtitle" style={{ textAlign: 'left', marginBottom: '1rem' }}>The Process</span>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>Crafting Elegance.</h2>
            <p style={{ color: 'var(--color-secondary)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              At Oakora Furniture, we believe that the spaces we inhabit shape our daily lives. Founded on the principles of timeless design and uncompromising quality, Oakora has grown into a destination for those who seek more than just functionality from their furnishings.
            </p>
            <p style={{ color: 'var(--color-secondary)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              Every piece in our collection is a testament to sustainable craftsmanship. We work alongside master artisans who understand the soul of wood, metal, and fabric, bringing them together in harmony to create heirlooms for the modern home.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-section" style={{ background: 'var(--color-bg)' }}>
        <div className="container text-center">
          <span className="section-subtitle">Our Principles</span>
          <h2 className="section-title" style={{ marginBottom: '4rem' }}>Why Choose Us</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }}>
            <div className="value-card">
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>Sustainability</h3>
              <p style={{ color: 'var(--color-secondary)', lineHeight: '1.6' }}>We responsibly source our materials to ensure an environmentally conscious footprint.</p>
            </div>
            <div className="value-card">
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>Integrity</h3>
              <p style={{ color: 'var(--color-secondary)', lineHeight: '1.6' }}>Honest design and transparent pricing. What you see is the culmination of skilled labor.</p>
            </div>
            <div className="value-card">
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>Endurance</h3>
              <p style={{ color: 'var(--color-secondary)', lineHeight: '1.6' }}>Furniture built to withstand the test of time, both structurally and aesthetically.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
