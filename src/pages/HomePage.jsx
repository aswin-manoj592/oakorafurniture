import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, Tags, Truck, Grid2x2, Command, Feather, Wind, Leaf, Hexagon } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await axios.get('http://localhost:3000/products');
        setFeaturedProducts(response.data.slice(0, 4));
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch featured products', err);
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="animate-fade">
      {/* 2. HERO SECTION */}
      <section className="hero-section">
        <img 
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80" 
          alt="Modern Furniture Showroom"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />

        <div className="container" style={{ zIndex: 1, position: 'relative' }}>
          <div className="glass-panel hero-glass animate-fade" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', color: 'var(--color-primary)' }}>
            <h1 className="gradient-text" style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
              Luxury Furniture for Your Home
            </h1>
            <p className="animate-stagger-1" style={{ fontSize: '1.2rem', marginBottom: '2.5rem', color: 'var(--color-secondary)' }}>
              Discover our curated collection of sophisticated, high-quality furniture to elevate your everyday living space.
            </p>
            <Link to="/products" className="btn-solid">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section className="container my-section">
        <div className="features-grid">
          <div className="feature-item glass-panel hover-lift animate-stagger-1">
            <div className="icon-wrapper"><ShieldCheck size={40} className="feature-icon" /></div>
            <h3 className="feature-title">Premium Quality</h3>
            <p>Crafted with the finest materials to endure the test of time.</p>
          </div>
          <div className="feature-item glass-panel hover-lift animate-stagger-2">
            <div className="icon-wrapper"><Tags size={40} className="feature-icon" /></div>
            <h3 className="feature-title">Affordable Price</h3>
            <p>Uncompromising style that fits perfectly within your budget.</p>
          </div>
          <div className="feature-item glass-panel hover-lift animate-stagger-3">
            <div className="icon-wrapper"><Truck size={40} className="feature-icon" /></div>
            <h3 className="feature-title">Free Delivery</h3>
            <p>Seamless, complimentary white-glove delivery on all orders.</p>
          </div>
          <div className="feature-item glass-panel hover-lift animate-stagger-4">
            <div className="icon-wrapper"><Grid2x2 size={40} className="feature-icon" /></div>
            <h3 className="feature-title">Wide Collection</h3>
            <p>Thousands of curated styles to perfectly match your home decor.</p>
          </div>
        </div>
      </section>

      {/* 4. CATEGORY SECTION */}
      <section className="py-section bg-white" style={{ background: 'var(--color-accent-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-subtitle">Explore Spaces</span>
            <h2 className="section-title" style={{ margin: 0 }}>Shop by Category</h2>
          </div>
          <div className="categories-masonry">
            <Link to="/products?category=Living Room" className="category-card masonry-large">
              <img src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80" alt="Living Room" />
              <div className="category-card-overlay">
                <div>
                  <h3>Living Room</h3>
                  <span className="btn-link" style={{ color: '#fff', marginTop: '1rem', display: 'inline-block', borderBottomColor: 'rgba(255,255,255,0.3)' }}>Explore <span style={{ marginLeft: '0.5rem' }}>&rarr;</span></span>
                </div>
              </div>
            </Link>
            <Link to="/products?category=Dining" className="category-card">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80" alt="Dining" />
              <div className="category-card-overlay">
                <div>
                  <h3>Dining</h3>
                  <span className="btn-link" style={{ color: '#fff', marginTop: '1rem', display: 'inline-block', borderBottomColor: 'rgba(255,255,255,0.3)' }}>Explore <span style={{ marginLeft: '0.5rem' }}>&rarr;</span></span>
                </div>
              </div>
            </Link>
            <Link to="/products?category=Bedroom" className="category-card masonry-wide">
              <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80" alt="Bedroom" />
              <div className="category-card-overlay">
                <div>
                  <h3>Bedroom</h3>
                  <span className="btn-link" style={{ color: '#fff', marginTop: '1rem', display: 'inline-block', borderBottomColor: 'rgba(255,255,255,0.3)' }}>Explore <span style={{ marginLeft: '0.5rem' }}>&rarr;</span></span>
                </div>
              </div>
            </Link>
            <Link to="/products?category=Office" className="category-card">
              <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=500&q=80" alt="Office" />
              <div className="category-card-overlay">
                <div>
                  <h3>Office</h3>
                  <span className="btn-link" style={{ color: '#fff', marginTop: '1rem', display: 'inline-block', borderBottomColor: 'rgba(255,255,255,0.3)' }}>Explore <span style={{ marginLeft: '0.5rem' }}>&rarr;</span></span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SECTION */}
      <section className="featured-products-section py-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-subtitle">A Curated Selection</span>
            <h2 className="section-title" style={{ margin: 0 }}>Featured Products</h2>
          </div>
          
          {loading ? (
            <div className="text-center" style={{ padding: '2rem 0' }}>Loading featured pieces...</div>
          ) : (
            <div className="product-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
              {featuredProducts.length === 0 && (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--color-secondary)' }}>
                  No featured products available. Check back soon.
                </div>
              )}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
             <Link to="/products" className="btn-outline">View All Collection</Link>
          </div>
        </div>
      </section>

      {/* 6. BRANDS SECTION */}
      <section className="brands-section animate-fade">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-subtitle" style={{ fontSize: '0.85rem' }}>Trusted Partners</span>
            <h2 style={{ fontSize: '2rem', margin: 0, fontFamily: 'var(--font-heading)' }}>Brands We Carry</h2>
          </div>
          <div className="brands-grid">
            <div className="brand-item">
              <Command size={28} />
              <span>Lumina</span>
            </div>
            <div className="brand-item">
              <Feather size={28} />
              <span>Urbanique</span>
            </div>
            <div className="brand-item">
              <Wind size={28} />
              <span>NordicHome</span>
            </div>
            <div className="brand-item">
              <Leaf size={28} />
              <span>EcoLiving</span>
            </div>
            <div className="brand-item">
              <Hexagon size={28} />
              <span>Atelier</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROMOTIONAL BANNERS */}
      <section className="promotional-banners-section container my-section">
        <div className="promo-banner-split">
          <div className="promo-img-wrapper">
             <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80" alt="Comfort Meets Style" />
          </div>
          <div className="promo-content-wrapper glass-panel hover-lift">
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Comfort Meets Style</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--color-secondary)', fontSize: '1.1rem' }}>Elevate your living spaces with our expertly crafted, comfortable, and timeless pieces designed to impress.</p>
            <Link to="/products" className="btn-solid">
              Explore Collection
            </Link>
          </div>
        </div>
        
        <div className="promo-banner-split promo-reverse" style={{ marginTop: '4rem' }}>
          <div className="promo-img-wrapper">
             <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80" alt="Sleep in Luxury" />
          </div>
          <div className="promo-content-wrapper glass-panel hover-lift">
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Sleep in Luxury</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--color-secondary)', fontSize: '1.1rem' }}>Transform your bedroom into a sanctuary of peace with our exclusive bedroom collection.</p>
            <Link to="/products?category=Bedroom" className="btn-solid">
              Shop Bedroom
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
