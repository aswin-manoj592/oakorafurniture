const Footer = () => {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) minmax(200px, 1fr) minmax(200px, 1fr)', gap: '4rem' }}>

        <div style={{ gridColumn: 'span 1' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: '2rem', marginBottom: '1.5rem', color: '#fff' }}>Oakora</h3>
          <p style={{ color: 'var(--color-secondary)', lineHeight: '1.8' }}>
            Elevating everyday spaces with thoughtful design and impeccable craftsmanship.
            Experience the harmony of form and function.
          </p>
        </div>

        <div>
          <h4 style={{ fontFamily: 'var(--font-body)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', marginBottom: '1.5rem', color: 'var(--color-accent-light)' }}>
            Products
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><a href="/products" className="footer-link">Living</a></li>
            <li><a href="/products" className="footer-link">Dining</a></li>
            <li><a href="/products" className="footer-link">Bedroom</a></li>
            <li><a href="/products" className="footer-link">Lighting</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontFamily: 'var(--font-body)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', marginBottom: '1.5rem', color: 'var(--color-accent-light)' }}>
            Contact Us
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--color-secondary)' }}>
            <li>OAKORA FURNITURE, KUTTIPURAM</li>
            <li>PALA BAZAR ,KUTHUPARAMBA</li>
            <li>
              <a href="mailto:inquiries@oakora.com" className="footer-link">inquiries@oakora.com</a>
            </li>
            <li style={{ marginTop: '0.5rem' }}>+91 8891922554 </li>
          </ul>
        </div>

      </div>

      <div className="container">
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--color-secondary)' }}>
          <div>&copy; {new Date().getFullYear()} Oakora Furniture. All Rights Reserved.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
