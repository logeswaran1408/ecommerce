import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  getCart, 
  removeFromCart, 
  updateCartQuantity, 
  getCartTotal,
  clearCart 
} from '../utils/cartUtils';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = getCart();
    setCartItems(cart);
    setTotal(getCartTotal());
  };

  const handleRemove = (productId) => {
    removeFromCart(productId);
    loadCart();
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemove(productId);
    } else {
      updateCartQuantity(productId, newQuantity);
      loadCart();
    }
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ paddingTop: '150px', minHeight: '60vh' }}>
        <div className="container text-center py-5">
          <div className="fs-1 mb-4">🛒</div>
          <h2 className="mb-3">Your cart is empty</h2>
          <p className="text-muted mb-4">Start shopping to add items to your cart!</p>
          <Link to="/products" className="btn btn-primary btn-lg btn-animated">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container py-5">
        <h1 className="mb-5 fade-in">
          <span className="gradient-text fw-bold">Shopping Cart</span>
        </h1>

        <div className="row">
          <div className="col-lg-8">
            {cartItems.map((item, index) => (
              <div 
                key={item.id} 
                className="card mb-3 border-0 shadow-sm fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{ height: '100px', objectFit: 'cover', width: '100%' }}
                      />
                    </div>
                    <div className="col-md-4">
                      <h5 className="fw-bold mb-1">{item.name}</h5>
                      <p className="text-muted small mb-0">{item.category}</p>
                      <p className="text-primary fw-bold mb-0 mt-2">${item.price}</p>
                    </div>
                    <div className="col-md-3">
                      <div className="input-group" style={{ maxWidth: '150px' }}>
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <input
                          type="number"
                          className="form-control text-center"
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                          min="1"
                        />
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 text-end">
                      <h5 className="fw-bold mb-2">${(item.price * item.quantity).toFixed(2)}</h5>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRemove(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg sticky-top" style={{ top: '100px' }}>
              <div 
                className="card-header text-white fw-bold"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
              >
                Order Summary
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal:</span>
                  <span className="fw-bold">${total.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Shipping:</span>
                  <span className="fw-bold text-success">
                    {total > 50 ? 'Free' : '$10.00'}
                  </span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="h5 fw-bold">Total:</span>
                  <span className="h5 fw-bold text-primary">
                    ${(total + (total > 50 ? 0 : 10)).toFixed(2)}
                  </span>
                </div>
                <button
                  className="btn btn-primary btn-lg w-100 btn-animated mb-2"
                  onClick={handleCheckout}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none'
                  }}
                >
                  Proceed to Checkout →
                </button>
                <Link
                  to="/products"
                  className="btn btn-outline-primary w-100"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

