import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const transparentPages = ['/'];
  const isTransparent = transparentPages.includes(location.pathname) && !scrolled;

  return (
    <nav 
      className="navbar" 
      style={{
        position: 'fixed',
        background: isTransparent ? 'transparent' : 'rgba(252, 251, 249, 0.95)',
        backdropFilter: isTransparent ? 'none' : 'blur(10px)',
        borderBottom: isTransparent ? 'none' : '1px solid rgba(0,0,0,0.05)',
        transition: 'all 0.4s ease',
        padding: scrolled ? '1rem 0' : '2rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          {/* Empty left flex space for centering brand if needed, or add left links */}
        </div>
        
        <Link to="/" className="nav-brand" style={{ flex: 1, textAlign: 'center', color: isTransparent ? '#fff' : 'var(--color-primary)', letterSpacing: '2px', fontWeight: '400', textTransform: 'uppercase' }}>
          Oakora
        </Link>
        
        <div className="nav-links" style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>Home</Link>
          <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>About Us</Link>
          <Link to="/products" className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>Products</Link>
          <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>Contact</Link>
          <Link 
            to="/admin" 
            className="nav-btn-admin" 
            style={{ 
              marginLeft: '1.5rem',
              padding: '0.6rem 1.4rem',
              borderRadius: '30px',
              border: `1px solid ${isTransparent ? 'rgba(255,255,255,0.4)' : 'var(--color-accent)'}`,
              color: isTransparent ? '#fff' : 'var(--color-accent)',
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              fontWeight: '500',
              display: 'inline-block',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            Manage Shop
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
