import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import ProductForm from '../components/ProductForm';
import '../styles/MyProducts.css';

export default function MyProducts() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userData'));
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchMyProducts();
  }, []);

  const fetchMyProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll();
      // Filter products by seller ID
      const myProducts = response.data.filter(p => p.sellerId?._id === user._id);
      setProducts(myProducts);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await productService.delete(productId);
      alert('Product deleted successfully!');
      fetchMyProducts();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchMyProducts();
  };

  if (loading) return <div className="loading">Loading your products...</div>;

  return (
    <div className="my-products">
      <div className="page-header">
        <h1>My Products</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="add-product-btn"
        >
          {showForm ? 'Cancel' : '+ Add New Product'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <ProductForm 
            onSuccess={handleFormSuccess}
            initialData={editingProduct}
          />
        </div>
      )}

      {products.length === 0 ? (
        <div className="no-products">
          <p>You haven't listed any products yet.</p>
          <button 
            onClick={() => setShowForm(true)}
            className="add-product-btn"
          >
            Add Your First Product
          </button>
        </div>
      ) : (
        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Category</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product._id}>
                  <td className="product-name">{product.name}</td>
                  <td className="price">₹{product.price.toFixed(2)}</td>
                  <td className="stock">{product.stock}</td>
                  <td className="category">{product.category}</td>
                  <td className="rating">
                    {product.rating ? `⭐ ${product.rating}/5` : 'No ratings'}
                  </td>
                  <td className="actions">
                    <button 
                      onClick={() => {
                        setEditingProduct(product);
                        setShowForm(true);
                      }}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteProduct(product._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
