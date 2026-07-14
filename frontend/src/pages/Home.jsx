import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function Home({ products, onAddToCart, activeCategory, setActiveCategory, searchQuery }) {
  const categoryConfig = [
    { name: 'All', emoji: '🔍' },
    { name: 'Fruits', emoji: '🥭' },
    { name: 'Vegetables', emoji: '🥦' },
    { name: 'Dairy & Eggs', emoji: '🥛' },
    { name: 'Bakery', emoji: '🍞' },
    { name: 'Beverages', emoji: '☕' },
    { name: 'Pantry & Grains', emoji: '🌾' },
    { name: 'Snacks & Sweets', emoji: '🍿' },
    { name: 'Meat & Seafood', emoji: '🍗' },
    { name: 'Frozen Foods', emoji: '❄️' },
    { name: 'Personal Care', emoji: '🧼' }
  ];

  // Client side filtering for category (backend does it, but we can do it on frontend state)
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Notion-style Page Header */}
      <div className="page-header">
        <div className="page-title-row">
          <span className="page-emoji">🌽</span>
          <span>Fresh Pantry</span>
        </div>
        <p className="page-subtitle">
          Welcome to your minimalist neighborhood grocery store. Fresh, handpicked, and delivered straight to your door.
        </p>

        {/* Notion-style Banner Callout */}
        <div className="notion-callout green" style={{ marginTop: '20px' }}>
          <span className="callout-emoji">🛵</span>
          <div className="callout-text">
            <strong>Free shipping</strong> on orders over <strong>₹500.00</strong>! Delivers in 1-2 hours.
          </div>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '16px',
        marginBottom: '24px',
        borderBottom: '1px solid var(--border-color)'
      }}>
        {categoryConfig.map((cat) => {
          const isActive = activeCategory.toLowerCase() === cat.name.toLowerCase();
          return (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className="notion-btn"
              style={{
                borderRadius: '20px',
                padding: '6px 14px',
                fontSize: '0.85rem',
                backgroundColor: isActive ? 'var(--text-main)' : 'var(--card-bg)',
                color: isActive ? 'var(--card-bg)' : 'var(--text-main)',
                borderColor: isActive ? 'var(--text-main)' : 'var(--border-color)',
                fontWeight: isActive ? '600' : '400',
                whiteSpace: 'nowrap'
              }}
            >
              <span style={{ marginRight: '6px' }}>{cat.emoji}</span>
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Search results stats */}
      {(searchQuery || activeCategory !== 'All') && (
        <div style={{
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          marginBottom: '16px'
        }}>
          Showing {filteredProducts.length} results 
          {activeCategory !== 'All' && <span> in <b>{activeCategory}</b></span>}
          {searchQuery && <span> matching "<b>{searchQuery}</b>"</span>}
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="notion-callout gray" style={{ 
          padding: '40px', 
          textAlign: 'center', 
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px' 
        }}>
          <span style={{ fontSize: '3rem' }}>🧐</span>
          <h3 style={{ fontWeight: 600 }}>No products found</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Try adjusting your search terms or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid-4">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product._id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      )}

      {/* Fresh Tips Section - mimics Notion's doc layout */}
      <div style={{ marginTop: '60px', paddingTop: '30px', borderTop: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>💡</span> Grocery Shopping Guidelines
        </h3>
        
        <div className="grid-2">
          <div className="notion-card" style={{ padding: '16px', backgroundColor: 'var(--bg-gray)' }}>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px' }}>🍃 Organic Quality</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', opacity: 0.9 }}>
              All our fruits and vegetables are sourced from certified organic local farmers. They are chemical-free and packed with nutrients.
            </p>
          </div>

          <div className="notion-card" style={{ padding: '16px', backgroundColor: 'var(--bg-gray)' }}>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px' }}>🥛 Dairy Sourcing</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', opacity: 0.9 }}>
              Our dairy is grass-fed and pasteurized under high quality standards, ensuring rich flavor and high calcium content.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
