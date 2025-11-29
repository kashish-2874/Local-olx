import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService, cartService } from '../services/api';
import '../styles/ProductsPage.css';

export default function ProductsPage({ setCartCount }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll();
      setProducts(response.data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    const user = JSON.parse(localStorage.getItem('userData'));
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      await cartService.addToCart(user._id, productId, 1);
      // Fetch cart and update cart count
      const cartRes = await cartService.getCart(user._id);
      setCartCount(cartRes.data.items.length);
      alert('Product added to cart!');
    } catch (err) {
      alert('Failed to add product to cart');
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="products-page">
      <h1>Our Products</h1>
      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products">No products found</div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product._id} className="product-card">
              <div className="product-image">
                {product.image && product.image[0] ? (
                  <img src={product.image[0]} alt={product.name} />
                ) : (
                  <div className="placeholder-image">No Image</div>
                )}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="description">{product.description.substring(0, 50)}...</p>
                <div className="product-footer">
                  <span className="price">${product.price}</span>
                  <div className="rating">
                    {product.rating ? `⭐ ${product.rating}/5` : 'No ratings'}
                  </div>
                </div>
                <div className="product-actions">
                  <Link to={`/product/${product._id}`} className="view-btn">
                    View Details
                  </Link>
                  <button 
                    onClick={() => handleAddToCart(product._id)}
                    className="add-to-cart-btn"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
