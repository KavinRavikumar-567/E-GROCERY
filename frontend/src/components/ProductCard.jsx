import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  const isOutOfStock = product.stock <= 0;

  // Map category to Notion tag colors
  const categoryColors = {
    'fruits': 'var(--bg-red)',
    'vegetables': 'var(--bg-green)',
    'dairy & eggs': 'var(--bg-blue)',
    'bakery': 'var(--bg-yellow)',
    'beverages': 'var(--bg-orange)',
    'pantry & grains': 'var(--bg-gray)',
    'snacks & sweets': 'var(--bg-orange)',
    'meat & seafood': 'var(--bg-red)',
    'frozen foods': 'var(--bg-blue)',
    'personal care': 'var(--bg-green)'
  };

  const getCategoryColor = (cat) => {
    return categoryColors[cat.toLowerCase()] || 'var(--bg-gray)';
  };

  return (
    <div className="notion-card animate-fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Popular Badge */}
      {product.popular && (
        <span style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          backgroundColor: 'var(--bg-yellow)',
          color: '#8A6D1C',
          padding: '2px 6px',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: '600',
          border: '1px solid #E6D090',
          zIndex: 1
        }}>
          🔥 Popular
        </span>
      )}

      {/* Image container */}
      <div style={{
        width: '100%',
        height: '180px',
        background: '#FAF9F6',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        overflow: 'hidden'
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
            transition: 'transform 0.2s ease-in-out'
          }}
          className="product-img-hover"
          onError={(e) => {
            // Fallback image if there's any load issue
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300';
          }}
        />
      </div>

      {/* Details Container */}
      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1
      }}>
        {/* Category tag */}
        <span style={{
          alignSelf: 'flex-start',
          fontSize: '0.75rem',
          fontWeight: '500',
          padding: '2px 8px',
          borderRadius: '4px',
          backgroundColor: getCategoryColor(product.category),
          color: 'var(--text-main)',
          border: '1px solid var(--border-color)',
          marginBottom: '8px',
          textTransform: 'capitalize'
        }}>
          {product.category}
        </span>

        {/* Product Name */}
        <h3 style={{
          fontSize: '1rem',
          fontWeight: '600',
          marginBottom: '4px',
          color: 'var(--text-main)',
          lineHeight: '1.3'
        }}>
          {product.name}
        </h3>

        {/* Quantity/Unit */}
        <span style={{
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginBottom: '8px'
        }}>
          Pack: {product.unit}
        </span>

        {/* Description */}
        <p style={{
          fontSize: '0.85rem',
          color: 'var(--text-main)',
          opacity: 0.8,
          marginBottom: '16px',
          flexGrow: 1,
          display: '-webkit-box',
          WebkitLineClamp: '2',
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.description || "Fresh and selected high-quality grocery product."}
        </p>

        {/* Bottom Row: Price & Buy */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '12px',
          borderTop: '1px solid var(--border-color)'
        }}>
          <div>
            <span style={{
              fontSize: '1.2rem',
              fontWeight: '700',
              color: 'var(--text-main)'
            }}>
              ₹{product.price.toFixed(2)}
            </span>
          </div>

          <div>
            {isOutOfStock ? (
              <span style={{
                fontSize: '0.8rem',
                color: '#D44037',
                fontWeight: '600',
                background: 'var(--bg-red)',
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid #F3C3C0'
              }}>
                Out of Stock
              </span>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <button
                  className="notion-btn primary"
                  onClick={() => onAddToCart(product)}
                  style={{
                    padding: '4px 10px',
                    fontSize: '0.85rem'
                  }}
                >
                  ➕ Add
                </button>
                <span style={{
                  fontSize: '0.75rem',
                  color: product.stock < 10 ? '#D9730D' : 'var(--text-muted)'
                }}>
                  {product.stock} left
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
