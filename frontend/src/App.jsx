import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';

const API_BASE = 'http://localhost:5000/api';

export default function App() {
  // Navigation & UI State
  const [currentPage, setCurrentPage] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Data State
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('qb_cart');
    return localCart ? JSON.parse(localCart) : [];
  });
  
  // Filter States
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    const localUser = localStorage.getItem('qb_user');
    return localUser ? JSON.parse(localUser) : null;
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [authError, setAuthError] = useState('');

  // Persist Cart
  useEffect(() => {
    localStorage.setItem('qb_cart', JSON.stringify(cart));
  }, [cart]);

  // Dark Mode Toggle
  useEffect(() => {
    const darkPreference = localStorage.getItem('qb_dark') === 'true';
    setIsDarkMode(darkPreference);
    if (darkPreference) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('qb_dark', String(newMode));
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Fetch Products on Load
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch Orders if Admin view loads
  useEffect(() => {
    if (currentUser?.isAdmin) {
      fetchOrders();
    }
  }, [currentUser, currentPage]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE}/products`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (e) {
      console.error("Error fetching products:", e);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE}/orders`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (e) {
      console.error("Error fetching orders:", e);
    }
  };

  // CART HANDLERS
  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item._id === product._id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          alert(`⚠️ Only ${product.stock} items available in stock.`);
          return prevCart;
        }
        return prevCart.map(item => 
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open sidebar for visual feedback
    setIsCartOpen(true);
  };

  const handleUpdateQty = (productId, qty) => {
    const product = products.find(p => p._id === productId);
    if (qty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    if (product && qty > product.stock) {
      alert(`⚠️ Only ${product.stock} items available in stock.`);
      return;
    }
    setCart(prevCart => prevCart.map(item => 
      item._id === productId ? { ...item, quantity: qty } : item
    ));
  };

  const handleRemoveItem = (productId) => {
    setCart(prevCart => prevCart.filter(item => item._id !== productId));
  };

  // AUTH HANDLERS
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const endpoint = isRegisterMode ? 'register' : 'login';
    const payload = isRegisterMode 
      ? authForm 
      : { email: authForm.email, password: authForm.password };

    try {
      const res = await fetch(`${API_BASE}/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Success
      setCurrentUser(data);
      localStorage.setItem('qb_user', JSON.stringify(data));
      setShowAuthModal(false);
      setAuthForm({ name: '', email: '', password: '' });
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('qb_user');
    setCurrentPage('home');
  };

  // ORDER HANDLERS
  const handlePlaceOrder = async (orderPayload) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Failed to place order');
    }
    
    // Refresh catalog products to reflect new stock levels
    fetchProducts();
    return data;
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchOrders();
      }
    } catch (e) {
      console.error("Error updating order status:", e);
    }
  };

  // PRODUCT CRUD (ADMIN)
  const handleAddProduct = async (productData) => {
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (e) {
      console.error("Error adding product:", e);
    }
  };

  const handleUpdateProduct = async (id, productData) => {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (e) {
      console.error("Error updating product:", e);
    }
  };

  const onDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (e) {
      console.error("Error deleting product:", e);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Banner Notice */}
      {!currentUser && (
        <div style={{
          backgroundColor: 'var(--bg-yellow)',
          color: '#8A6D1C',
          textAlign: 'center',
          fontSize: '0.8rem',
          padding: '6px',
          borderBottom: '1px solid var(--border-color)',
          fontWeight: 500
        }}>
          💡 <strong>Demo Credentials</strong> — Admin: <code>admin@yoursgrocery.com</code> (password: <code>adminpassword</code>) | Guest: <code>guest@yoursgrocery.com</code> (password: <code>guestpassword</code>)
        </div>
      )}

      {/* Navigation */}
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        onLogout={handleLogout}
        onLoginClick={() => setShowAuthModal(true)}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Cart Sidebar */}
      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckoutClick={() => {
          setIsCartOpen(false);
          setCurrentPage('checkout');
        }}
      />

      {/* Page Routing content */}
      <main style={{ flexGrow: 1, padding: '20px 0' }}>
        {currentPage === 'home' && (
          <Home 
            products={products}
            onAddToCart={handleAddToCart}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchQuery={searchQuery}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout 
            cartItems={cart}
            onPlaceOrder={handlePlaceOrder}
            clearCart={() => setCart([])}
            setCurrentPage={setCurrentPage}
            currentUser={currentUser}
          />
        )}

        {currentPage === 'admin' && currentUser?.isAdmin && (
          <Admin 
            products={products}
            orders={orders}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={onDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: 'var(--bg-gray)',
        borderTop: '1px solid var(--border-color)',
        padding: '24px 0',
        textAlign: 'center',
        fontSize: '0.85rem',
        color: 'var(--text-muted)',
        marginTop: 'auto'
      }}>
        <div className="container">
          <p>© 2026 Yours Grocery. Built with 💚 in Notion Minimalist Style.</p>
          <p style={{ marginTop: '4px', fontSize: '0.75rem' }}>MongoDB + Express + React + Node.js (MERN)</p>
        </div>
      </footer>

      {/* AUTHENTICATION MODAL */}
      {showAuthModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          animation: 'fadeIn 0.15s ease-out'
        }} onClick={() => setShowAuthModal(false)}>
          
          <div className="notion-card" style={{
            width: '100%',
            maxWidth: '380px',
            backgroundColor: 'var(--card-bg)',
            padding: '24px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)'
          }} onClick={(e) => e.stopPropagation()}>
            
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
              {isRegisterMode ? '✨ Join Yours Grocery' : '👋 Welcome Back'}
            </h3>

            {authError && (
              <div className="notion-callout red" style={{ padding: '8px 12px', fontSize: '0.85rem', marginBottom: '16px' }}>
                <span className="callout-emoji">🚨</span>
                <div className="callout-text">{authError}</div>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {isRegisterMode && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Name</label>
                  <input 
                    type="text" 
                    placeholder="Your name" 
                    className="notion-input" 
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    required
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Email</label>
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="notion-input" 
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="notion-input" 
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="notion-btn primary" style={{ width: '100%', padding: '10px', marginTop: '6px' }}>
                {isRegisterMode ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.85rem' }}>
              <button 
                onClick={() => setIsRegisterMode(!isRegisterMode)}
                style={{ color: 'var(--accent-blue)', cursor: 'pointer' }}
              >
                {isRegisterMode ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
