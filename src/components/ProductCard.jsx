import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className="lux-product-card">
      <div className="lux-product-img-wrapper">
        <img 
          src={product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80'} 
          alt={product.name} 
          className="lux-product-img" 
        />
        <div className="lux-product-overlay">
          <span className="lux-view-btn">View Details</span>
        </div>
      </div>
      <div>
        <span className="lux-product-category">{product.category || 'Collection'}</span>
        <div className="lux-product-info">
          <h3 className="lux-product-name">{product.name}</h3>
          <div className="lux-product-price">${Number(product.price).toFixed(2)}</div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
