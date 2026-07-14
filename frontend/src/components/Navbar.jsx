import React from 'react';

export default function Navbar({
  cartCount,
  onCartToggle,
  searchQuery,
  setSearchQuery,
  currentUser,
  onLogout,
  onLoginClick,
  currentPage,
  setCurrentPage,
  isDarkMode,
  toggleDarkMode
}) {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--card-bg)',
      borderBottom: '1px solid var(--border-color)',
      padding: '12px 0',
      transition: 'background-color var(--transition-speed), border-color var(--transition-speed)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentPage('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            fontSize: '1.25rem',
            fontWeight: 700,
            letterSpacing: '-0.02em'
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>🛍️</span>
          <span>Yours Grocery</span>
        </div>

        {/* Search Bar - only visible on home page */}
        {currentPage === 'home' ? (
          <div style={{ flex: '1', maxWidth: '400px', minWidth: '200px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search products..."
              className="notion-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                paddingLeft: '32px',
                fontSize: '0.9rem',
                height: '36px'
              }}
            />
            <span style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
              pointerEvents: 'none'
            }}>🔍</span>
          </div>
        ) : (
          <div style={{ flex: '1', maxWidth: '400px' }}></div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Page links */}
          <button 
            className="notion-btn" 
            style={{ 
              fontWeight: currentPage === 'home' ? '600' : '400',
              border: currentPage === 'home' ? '1px solid var(--text-main)' : '1px solid var(--border-color)'
            }}
            onClick={() => setCurrentPage('home')}
          >
            🌱 Shop
          </button>

          {currentUser?.isAdmin && (
            <button 
              className="notion-btn"
              style={{ 
                fontWeight: currentPage === 'admin' ? '600' : '400',
                border: currentPage === 'admin' ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-yellow)'
              }}
              onClick={() => setCurrentPage('admin')}
            >
              ⚙️ Admin Panel
            </button>
          )}

          {/* Dark Mode toggle */}
          <button 
            className="notion-btn"
            onClick={toggleDarkMode}
            title="Toggle light/dark mode"
            style={{ padding: '6px 8px' }}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          {/* User Profile Info */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                fontSize: '0.85rem',
                background: 'var(--hover-bg)',
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid var(--border-color)'
              }}>
                {currentUser.isAdmin ? '👑' : '👤'} {currentUser.name}
              </span>
              <button 
                className="notion-btn danger" 
                onClick={onLogout}
                style={{ padding: '4px 8px', fontSize: '0.8rem' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              className="notion-btn primary" 
              onClick={onLoginClick}
            >
              Sign In
            </button>
          )}

          {/* Shopping Cart Button */}
          <button 
            className="notion-btn"
            onClick={onCartToggle}
            style={{
              backgroundColor: 'var(--text-main)',
              color: 'var(--card-bg)',
              fontWeight: '600',
              border: 'none',
              position: 'relative'
            }}
          >
            🛒 Cart
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: '#D44037',
                color: '#fff',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                border: '2px solid var(--card-bg)'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
