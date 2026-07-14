import React from 'react';

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckoutClick
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 50.00;
  const total = subtotal + deliveryFee;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.3)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'flex-end',
      animation: 'fadeIn 0.15s ease-out'
    }} onClick={onClose}>
      
      {/* Drawer content */}
      <div style={{
        width: '100%',
        maxWidth: '450px',
        height: '100%',
        backgroundColor: 'var(--card-bg)',
        borderLeft: '1px solid var(--border-color)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: '-4px 0 24px rgba(0,0,0,0.08)'
      }} onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '20px'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🛒</span> Shopping Cart
          </h2>
          <button 
            onClick={onClose}
            className="notion-btn" 
            style={{ border: 'none', fontSize: '1.2rem', padding: '4px 8px' }}
          >
            ✕
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{ flexGrow: 1, overflowY: 'auto', marginBottom: '20px' }}>
          {cartItems.length === 0 ? (
            <div className="notion-callout gray" style={{ marginTop: '20px', textAlign: 'center', flexDirection: 'column' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🥑</div>
              <p style={{ fontWeight: '500' }}>Your cart is empty</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Browse our selection and add items to get started!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cartItems.map((item) => (
                <div key={item._id} style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  padding: '12px',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  backgroundColor: 'var(--bg-color)'
                }}>
                  {/* Thumbnail */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#fff',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4px'
                  }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100';
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flexGrow: 1 }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      {item.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      ₹{item.price.toFixed(2)} / {item.unit}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
                      {/* Quantity Controls */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        backgroundColor: 'var(--card-bg)'
                      }}>
                        <button 
                          onClick={() => onUpdateQty(item._id, item.quantity - 1)}
                          style={{ padding: '2px 8px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          -
                        </button>
                        <span style={{ padding: '0 8px', fontSize: '0.85rem', fontWeight: 600 }}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => onUpdateQty(item._id, item.quantity + 1)}
                          style={{ padding: '2px 8px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => onRemoveItem(item._id)}
                        style={{ fontSize: '0.8rem', color: '#D44037', cursor: 'pointer' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Total Item Price */}
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pricing Summary */}
        {cartItems.length > 0 && (
          <div style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
              <span style={{ fontWeight: 500 }}>₹{subtotal.toFixed(2)}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Delivery</span>
              <span style={{ fontWeight: 500 }}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
              </span>
            </div>

            {deliveryFee > 0 && (
              <p style={{ fontSize: '0.75rem', color: '#D9730D', marginBottom: '12px', background: 'var(--bg-orange)', padding: '4px 8px', borderRadius: '4px' }}>
                💡 Add <b>₹{(500 - subtotal).toFixed(2)}</b> more to unlock free delivery!
              </p>
            )}

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '20px',
              fontSize: '1.1rem',
              fontWeight: 700,
              paddingTop: '12px',
              borderTop: '1px solid var(--border-color)'
            }}>
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button 
              className="notion-btn primary"
              onClick={onCheckoutClick}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '1rem',
                fontWeight: 600
              }}
            >
              Proceed to Checkout ➜
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
