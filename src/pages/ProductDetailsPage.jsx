import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch product details.');
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="page-header" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading details...</div>;
  if (error || !product) return <div className="page-header" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'red' }}>{error || 'Product not found'}</div>;

  return (
    <div className="animate-fade pb-10">
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '4rem' }}>
        <Link to="/products" className="btn-link" style={{ marginBottom: '3rem', fontSize: '1rem' }}>
          &larr; Back to Products
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1.2fr) minmax(300px, 0.8fr)', gap: '6rem', alignItems: 'start' }}>

          {/* Image Gallery Area */}
          <div className="detail-gallery">
            <div className="detail-main-image-container">
              <img
                src={product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'}
                alt={product.name}
                className="detail-main-image"
              />
            </div>
          </div>

          {/* Details Area */}
          {/* Details Area */}
          <div style={{ paddingTop: '2rem' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-accent)', marginBottom: '1rem', display: 'block' }}>
              {product.category} Collection
            </span>
            <h1 style={{ fontSize: '3.5rem', margin: '0 0 1.5rem', lineHeight: '1.1' }}>
              {product.name}
            </h1>

            <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-body)', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
              ${Number(product.price).toFixed(2)}
            </div>

            <p style={{ fontSize: '1.1rem', color: 'var(--color-secondary)', lineHeight: '1.9', marginBottom: '3rem' }}>
              {product.description}
            </p>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem', marginTop: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontFamily: 'var(--font-body)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Availability & Specs
              </h3>

              <table className="detail-specs-table">
                <tbody>
                  <tr>
                    <td>Materials</td>
                    <td>Premium sustainably sourced wood and artisanal hardware.</td>
                  </tr>
                  <tr>
                    <td>Dimensions</td>
                    <td>Varies by specific model configuration. Contact us for tear sheets.</td>
                  </tr>
                  <tr>
                    <td>Lead Time</td>
                    <td>In stock items ship within 2-3 weeks via white-glove delivery.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-solid" style={{ flex: '1 1 200px', textAlign: 'center' }}>
                Inquire For Purchase
              </Link>
              <a
                href={`https://wa.me/8547413162?text=Hi,%20I'm%20interested%20in%20the%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid"
                style={{ flex: '1 1 200px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: '#25D366', borderColor: '#25D366', color: '#fff' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
