import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService, cartService } from '../services/api';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productService.getById(id);
      setProduct(response.data);
    } catch (err) {
      console.error('Failed to load product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const user = JSON.parse(localStorage.getItem('userData'));
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      await cartService.addToCart(user._id, product._id, quantity);
      alert('Product added to cart!');
    } catch (err) {
      alert('Failed to add product to cart');
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('userData'));
    if (!user) {
      alert('Please login to add a review');
      return;
    }

    try {
      await productService.addReview(product._id, {
        userId: user._id,
        rating: parseInt(review.rating),
        comment: review.comment
      });
      alert('Review added successfully!');
      setReview({ rating: 5, comment: '' });
      fetchProduct();
    } catch (err) {
      alert('Failed to add review');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-detail">
      <button onClick={() => navigate('/')} className="back-btn">
        ← Back to Products
      </button>

      <div className="detail-container">
        <div className="detail-image">
          {product.image && product.image[0] ? (
            <img src={product.image[0]} alt={product.name} />
          ) : (
            <div className="placeholder">No Image</div>
          )}
        </div>

        <div className="detail-info">
          <h1>{product.name}</h1>
          
          <div className="rating">
            {product.rating ? `⭐ ${product.rating}/5` : 'No ratings yet'}
          </div>

          <p className="description">{product.description}</p>

          <div className="price-section">
            <span className="price">₹{product.price}</span>
            <span className="stock">
              Stock: {product.stock > 0 ? product.stock : 'Out of Stock'}
            </span>
          </div>

          <div className="add-to-cart-section">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="quantity-input"
            />
            <button 
              onClick={handleAddToCart}
              className="add-btn"
              disabled={product.stock === 0}
            >
              Add to Cart
            </button>
          </div>

          <div className="seller-info">
            <h3>Seller Information</h3>
            <p>ID: {product.sellerId}</p>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Reviews</h2>
        
        {product.reviews && product.reviews.length > 0 ? (
          <div className="reviews-list">
            {product.reviews.map((rev, idx) => (
              <div key={idx} className="review">
                <div className="review-header">
                  <span className="reviewer">User Review</span>
                  <span className="rating">⭐ {rev.rating}/5</span>
                </div>
                <p className="review-comment">{rev.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-reviews">No reviews yet</p>
        )}

        <form onSubmit={handleAddReview} className="review-form">
          <h3>Add Your Review</h3>
          <div className="form-group">
            <label>Rating:</label>
            <select 
              value={review.rating} 
              onChange={(e) => setReview({...review, rating: e.target.value})}
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Poor</option>
              <option value="1">1 - Terrible</option>
            </select>
          </div>
          <div className="form-group">
            <label>Comment:</label>
            <textarea
              value={review.comment}
              onChange={(e) => setReview({...review, comment: e.target.value})}
              placeholder="Share your thoughts..."
              rows="4"
            />
          </div>
          <button type="submit" className="submit-btn">Submit Review</button>
        </form>
      </div>
    </div>
  );
}
