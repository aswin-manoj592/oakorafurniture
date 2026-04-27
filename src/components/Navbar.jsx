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
        
        <Link to="/" className="nav-brand" style={{ flex: 1, textAlign: 'center', color: isTransparent ? '#fff' : 'var(--color-primary)' }}>
          Oakora Furniture
        </Link>
        
        <div className="nav-links" style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>Home</Link>
          <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>About Us</Link>
          <Link to="/products" className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>Products</Link>
          <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`} style={{ color: isTransparent ? '#fff' : 'var(--color-primary)' }}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
