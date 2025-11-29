import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import '../styles/ProductForm.css';

export default function ProductForm({ onSuccess, initialData = null }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userData'));

  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      price: '',
      description: '',
      image: [],
      category: '',
      stock: ''
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? parseFloat(value) : value
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    // In a real app, you'd upload images to a server
    setFormData(prev => ({
      ...prev,
      image: files.map(f => URL.createObjectURL(f))
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.name || !formData.price || !formData.description || !formData.category) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    try {
      const productData = {
        ...formData,
        sellerId: user._id
      };

      if (initialData && initialData._id) {
        await productService.update(initialData._id, productData);
      } else {
        await productService.create(productData);
      }

      alert(initialData ? 'Product updated successfully!' : 'Product added successfully!');
      onSuccess && onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>{initialData ? 'Edit Product' : 'Add New Product'}</h2>

      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <label>Product Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Price (USD) *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label>Stock Quantity *</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            min="0"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label>Category *</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="e.g., Electronics, Clothing, Books"
          required
        />
      </div>

      <div className="form-group">
        <label>Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Detailed product description"
          rows="5"
          required
        />
      </div>

      <div className="form-group">
        <label>Product Images</label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
        />
        {formData.image.length > 0 && (
          <div className="image-preview">
            {formData.image.map((img, idx) => (
              <img key={idx} src={img} alt={`Preview ${idx}`} />
            ))}
          </div>
        )}
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'Saving...' : initialData ? 'Update Product' : 'Add Product'}
      </button>
    </form>
  );
}
