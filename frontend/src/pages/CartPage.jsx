import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartService } from '../services/api';
import '../styles/CartPage.css';

export default function CartPage({ setCartCount }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const user = JSON.parse(localStorage.getItem('userData'));
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      const response = await cartService.getCart(user._id);
      setCart(response.data);
      // Update cart count in navbar
      if (typeof setCartCount === 'function') {
        setCartCount(response.data.items.length);
      }
    } catch (err) {
      console.error('Failed to load cart:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    const user = JSON.parse(localStorage.getItem('userData'));
    try {
      await cartService.removeFromCart(user._id, productId);
      fetchCart();
    } catch (err) {
      alert('Failed to remove item');
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    const user = JSON.parse(localStorage.getItem('userData'));
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    try {
      await cartService.updateQuantity(user._id, productId, quantity);
      fetchCart();
    } catch (err) {
      alert('Failed to update quantity');
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      return total + (item.productId.price * item.quantity);
    }, 0).toFixed(2);
  };

  if (loading) return <div className="loading">Loading cart...</div>;

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty</h1>
        <p>Add some products to get started!</p>
        <button onClick={() => navigate('/')} className="continue-btn">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId._id} className="cart-item">
              <img 
                src={item.productId.image?.[0] || 'placeholder.jpg'} 
                alt={item.productId.name}
                className="item-image"
              />
              <div className="item-details">
                <h3>{item.productId.name}</h3>
                <p className="item-price">${item.productId.price}</p>
              </div>
              <div className="quantity-control">
                <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity - 1)}>
                  -
                </button>
                <input 
                  type="number" 
                  value={item.quantity}
                  onChange={(e) => handleUpdateQuantity(item.productId._id, parseInt(e.target.value))}
                />
                <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <div className="item-total">
                ${(item.productId.price * item.quantity).toFixed(2)}
              </div>
              <button 
                onClick={() => handleRemoveItem(item.productId._id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${calculateTotal()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${calculateTotal()}</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="checkout-btn"
          >
            Proceed to Checkout
          </button>
          <button 
            onClick={() => navigate('/')}
            className="continue-shopping-btn"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
