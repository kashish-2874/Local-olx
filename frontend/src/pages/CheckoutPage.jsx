import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService, paymentService, cartService } from '../services/api';
import '../styles/CheckoutPage.css';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userData'));
  
  const [formData, setFormData] = useState({
    shippingAddress: '',
    paymentMethod: 'credit_card'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Get cart items
      const cartResponse = await cartService.getCart(user._id);
      const cart = cartResponse.data;

      if (!cart.items || cart.items.length === 0) {
        alert('Cart is empty');
        setLoading(false);
        return;
      }

      const totalAmount = cart.items.reduce((total, item) => 
        total + (item.productId.price * item.quantity), 0
      );

      // Create order
      const orderData = {
        userId: user._id,
        items: cart.items.map(item => ({
          productId: item.productId._id,
          name: item.productId.name,
          price: item.productId.price,
          quantity: item.quantity
        })),
        totalAmount,
        customerEmail: user.email,
        shippingAddress: formData.shippingAddress
      };

      const orderResponse = await orderService.create(orderData);
      const order = orderResponse.data;

      // Create payment
      await paymentService.create({
        orderId: order._id,
        userId: user._id,
        amount: totalAmount,
        method: formData.paymentMethod,
        transactionId: `TXN-${Date.now()}`
      });

      alert('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Shipping Address</h2>
          <div className="form-group">
            <label>Address:</label>
            <textarea
              name="shippingAddress"
              value={formData.shippingAddress}
              onChange={handleChange}
              placeholder="Enter your shipping address"
              required
              rows="4"
            />
          </div>

          <h2>Payment Method</h2>
          <div className="form-group">
            <label>Payment Method:</label>
            <select 
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
            >
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="stripe">Stripe</option>
              <option value="upi">UPI</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="place-order-btn"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <p>User: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      </div>
    </div>
  );
}
