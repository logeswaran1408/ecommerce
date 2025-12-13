import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { name: 'Electronics', icon: '📱', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { name: 'Fashion', icon: '👕', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { name: 'Home', icon: '🏠', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { name: 'Sports', icon: '⚽', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="text-white text-center py-5"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          paddingTop: '120px !important',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 slide-in-left">
              <h1 className="display-3 fw-bold mb-4">
                Welcome to <span className="text-warning">ShopHub</span>
              </h1>
              <p className="lead mb-4">
                Discover amazing products at unbeatable prices. 
                Shop the latest trends and enjoy fast delivery.
              </p>
              <Link 
                to="/products" 
                className="btn btn-light btn-lg btn-animated px-5 py-3 me-3"
                style={{ fontSize: '1.2rem' }}
              >
                Shop Now 🛒
              </Link>
              <Link 
                to="/products" 
                className="btn btn-outline-light btn-lg btn-animated px-5 py-3"
                style={{ fontSize: '1.2rem' }}
              >
                Explore
              </Link>
            </div>
            <div className="col-lg-6 slide-in-right mt-5 mt-lg-0">
              <div 
                className="rounded-4 shadow-lg p-4"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800" 
                  alt="Shopping" 
                  className="img-fluid rounded-4"
                  style={{ maxHeight: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 my-5">
        <div className="container">
          <h2 className="text-center mb-5 fade-in">
            <span className="gradient-text fw-bold">Shop by Category</span>
          </h2>
          <div className="row g-4">
            {categories.map((category, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <Link 
                  to="/products" 
                  className="text-decoration-none"
                  style={{ display: 'block' }}
                >
                  <div 
                    className="card card-hover text-white text-center p-4 h-100 border-0"
                    style={{
                      background: category.color,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div className="fs-1 mb-3">{category.icon}</div>
                    <h4 className="fw-bold">{category.name}</h4>
                    <p className="mb-0 opacity-75">Explore Collection →</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
        }}
      >
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4 text-center fade-in">
              <div className="fs-1 mb-3">🚚</div>
              <h5 className="fw-bold">Free Shipping</h5>
              <p className="text-muted">On orders over $50</p>
            </div>
            <div className="col-md-4 text-center fade-in">
              <div className="fs-1 mb-3">🔒</div>
              <h5 className="fw-bold">Secure Payment</h5>
              <p className="text-muted">100% secure transactions</p>
            </div>
            <div className="col-md-4 text-center fade-in">
              <div className="fs-1 mb-3">↩️</div>
              <h5 className="fw-bold">Easy Returns</h5>
              <p className="text-muted">30-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-5 text-white text-center"
        style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        }}
      >
        <div className="container">
          <h2 className="display-5 fw-bold mb-4">Ready to Start Shopping?</h2>
          <p className="lead mb-4">Join thousands of happy customers today!</p>
          <Link 
            to="/products" 
            className="btn btn-light btn-lg btn-animated px-5 py-3"
          >
            Browse Products →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

