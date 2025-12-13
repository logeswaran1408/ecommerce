import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { addToCart, getCartCount } from '../utils/cartUtils';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProduct = productsData.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
    setCartCount(getCartCount());
  }, [id]);

  if (!product) {
    return (
      <div className="container text-center py-5" style={{ paddingTop: '150px' }}>
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setCartCount(getCartCount());
    
    // Show success message
    const button = document.activeElement;
    if (button) {
      const originalText = button.innerHTML;
      button.innerHTML = 'Added! ✓';
      button.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
      }, 2000);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const getDiscount = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  // Create multiple images for gallery (using same image for demo)
  const galleryImages = [
    product.image,
    product.image,
    product.image,
    product.image
  ];

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container py-5">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/products">Products</Link></li>
            <li className="breadcrumb-item active">{product.name}</li>
          </ol>
        </nav>

        <div className="row g-5">
          {/* Image Gallery */}
          <div className="col-md-6">
            <div className="mb-3">
              <img 
                src={galleryImages[selectedImage]} 
                alt={product.name}
                className="img-fluid rounded-4 shadow-lg"
                style={{ 
                  width: '100%', 
                  height: '500px', 
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease'
                }}
              />
            </div>
            <div className="d-flex gap-2">
              {galleryImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  className={`img-thumbnail ${selectedImage === index ? 'border-primary border-3' : ''}`}
                  style={{
                    width: '100px',
                    height: '100px',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() => setSelectedImage(index)}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="col-md-6">
            <h1 className="display-5 fw-bold mb-3">{product.name}</h1>
            <div className="mb-3">
              <span className="badge bg-primary mb-2">{product.category}</span>
              {product.originalPrice > product.price && (
                <span className="badge bg-danger ms-2">
                  -{getDiscount(product.price, product.originalPrice)}% OFF
                </span>
              )}
            </div>
            <div className="mb-3">
              <span className="text-warning fs-4">
                {'⭐'.repeat(Math.floor(product.rating))}
              </span>
              <span className="text-muted ms-2">({product.rating} rating)</span>
            </div>
            <div className="mb-4">
              <span className="h2 text-primary fw-bold me-3">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="h5 text-muted text-decoration-line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            <p className="lead mb-4">{product.description}</p>
            
            {/* Quantity Selector */}
            <div className="mb-4">
              <label className="form-label fw-bold">Quantity</label>
              <div className="input-group" style={{ maxWidth: '200px' }}>
                <button
                  className="btn btn-outline-primary"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <input
                  type="number"
                  className="form-control text-center"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                />
                <button
                  className="btn btn-outline-primary"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="d-flex gap-3 mb-4">
              <button
                className="btn btn-primary btn-lg btn-animated flex-fill"
                onClick={handleAddToCart}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none'
                }}
              >
                Add to Cart 🛒
              </button>
              <button
                className="btn btn-success btn-lg btn-animated flex-fill"
                onClick={handleBuyNow}
                style={{
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  border: 'none'
                }}
              >
                Buy Now ⚡
              </button>
            </div>

            <div className="alert alert-info">
              <strong>✓</strong> Free shipping on orders over $50<br/>
              <strong>✓</strong> 30-day return policy<br/>
              <strong>✓</strong> Secure payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

