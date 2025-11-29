import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';
import ProductsPage from './pages/ProductsPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import OrdersPage from './pages/OrdersPage';
import MyProducts from './pages/MyProducts';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              🛒 E-Shop
            </Link>
            <div className="nav-menu">
              <Link to="/" className="nav-link">Browse</Link>
              {isLoggedIn && (
                <Link to="/my-products" className="nav-link">
                  📦 Sell
                </Link>
              )}
              <Link to="/cart" className="nav-link">
                Cart <span className="cart-count">{cartCount}</span>
              </Link>
              {isLoggedIn ? (
                <>
                  <Link to="/orders" className="nav-link">Orders</Link>
                  <Link to="/profile" className="nav-link">Profile</Link>
                  <button onClick={handleLogout} className="nav-btn logout-btn">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/register" className="nav-link">Register</Link>
                </>
              )}
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<ProductsPage setCartCount={setCartCount} />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage setCartCount={setCartCount} />} />
            <Route path="/checkout" element={isLoggedIn ? <CheckoutPage /> : <Navigate to="/login" />} />
            <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={isLoggedIn ? <ProfilePage user={user} /> : <Navigate to="/login" />} />
            <Route path="/orders" element={isLoggedIn ? <OrdersPage /> : <Navigate to="/login" />} />
            <Route path="/my-products" element={isLoggedIn ? <MyProducts /> : <Navigate to="/login" />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2025 E-Commerce Store. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
