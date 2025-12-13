import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { addToCart, getCartCount } from '../utils/cartUtils';

const Products = () => {
  const [products, setProducts] = useState(productsData);
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCartCount(getCartCount());
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by price
    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    setFilteredProducts(filtered);
  }, [selectedCategory, priceRange, products]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setCartCount(getCartCount());
    
    // Show success animation
    const button = document.activeElement;
    if (button) {
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 150);
    }
  };

  const getDiscount = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container py-5">
        <h1 className="text-center mb-5 fade-in">
          <span className="gradient-text fw-bold">Our Products</span>
        </h1>

        {/* Filters */}
        <div className="row mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <label className="form-label fw-bold">Category</label>
            <select 
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">
              Price Range: ${priceRange[0]} - ${priceRange[1]}
            </label>
            <input 
              type="range" 
              className="form-range"
              min="0"
              max="500"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="row g-4">
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="col-md-6 col-lg-4"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card card-hover h-100 border-0 shadow-sm">
                  <div className="img-zoom position-relative">
                    <Link to={`/product/${product.id}`}>
                      <img 
                        src={product.image} 
                        className="card-img-top" 
                        alt={product.name}
                        style={{ height: '300px', objectFit: 'cover' }}
                      />
                    </Link>
                    {product.originalPrice > product.price && (
                      <span 
                        className="badge bg-danger position-absolute top-0 end-0 m-2"
                        style={{ fontSize: '0.9rem' }}
                      >
                        -{getDiscount(product.price, product.originalPrice)}%
                      </span>
                    )}
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{product.name}</h5>
                    <p className="text-muted small mb-2">{product.category}</p>
                    <div className="mb-3">
                      <span className="text-warning">
                        {'⭐'.repeat(Math.floor(product.rating))}
                      </span>
                      <span className="text-muted ms-2">({product.rating})</span>
                    </div>
                    <div className="mb-3">
                      <span className="h5 text-primary fw-bold">${product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-muted text-decoration-line-through ms-2">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <button
                      className="btn btn-primary btn-animated mt-auto"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart 🛒
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <h4 className="text-muted">No products found</h4>
            <p className="text-muted">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;

