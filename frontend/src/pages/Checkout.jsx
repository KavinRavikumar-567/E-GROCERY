import React, { useState } from 'react';

export default function Checkout({ cartItems, onPlaceOrder, clearCart, setCurrentPage, currentUser }) {
  const [shipping, setShipping] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    address: '',
    city: '',
    postalCode: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderReceipt, setOrderReceipt] = useState(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 ? 0 : 50.00;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shipping.name || !shipping.email || !shipping.address || !shipping.city || !shipping.postalCode) {
      setError('Please fill in all delivery fields.');
      return;
    }
    
    setError('');
    setIsSubmitting(true);

    try {
      const orderPayload = {
        user: { name: shipping.name, email: shipping.email },
        items: cartItems.map(item => ({
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        totalAmount: total,
        shippingAddress: {
          address: shipping.address,
          city: shipping.city,
          postalCode: shipping.postalCode
        },
        paymentMethod
      };

      const newOrder = await onPlaceOrder(orderPayload);
      setOrderReceipt(newOrder);
      clearCart();
    } catch (err) {
      setError(err.message || 'Error placing order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render Order Confirmation Screen
  if (orderReceipt) {
    return (
      <div className="container animate-fade-in" style={{ padding: '60px 0', maxWidth: '600px' }}>
        <div className="notion-card" style={{ padding: '32px', backgroundColor: 'var(--card-bg)' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span style={{ fontSize: '3.5rem' }}>🎉</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginTop: '12px' }}>Order Confirmed!</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
              Thank you for shopping with QuickBasket.
            </p>
          </div>

          <div className="notion-callout green" style={{ marginBottom: '24px' }}>
            <span className="callout-emoji">📜</span>
            <div className="callout-text" style={{ fontSize: '0.9rem' }}>
              Order ID: <strong>{orderReceipt._id}</strong><br />
              Estimated Delivery: <strong>1 - 2 Hours</strong>
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '12px' }}>
            Receipt Summary
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
            {orderReceipt.items.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>{item.productName} (x{item.quantity})</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <span>Delivery</span>
                <span>{orderReceipt.totalAmount - subtotal === 0 ? 'FREE' : `₹${(orderReceipt.totalAmount - subtotal).toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, marginTop: '6px' }}>
                <span>Total Paid</span>
                <span>₹{orderReceipt.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              className="notion-btn primary"
              onClick={() => setCurrentPage('home')}
              style={{ flex: 1, padding: '10px' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Header */}
      <div className="page-header">
        <div className="page-title-row">
          <span className="page-emoji">✍️</span>
          <span>Checkout</span>
        </div>
        <p className="page-subtitle">Confirm your items and complete your delivery details.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="notion-callout red" style={{ marginTop: '20px' }}>
          <span className="callout-emoji">⚠️</span>
          <div className="callout-text">
            Your cart is empty. You cannot checkout without items. 
            <button onClick={() => setCurrentPage('home')} style={{ marginLeft: '10px', textDecoration: 'underline', cursor: 'pointer', fontWeight: 'bold' }}>
              Go back to shop.
            </button>
          </div>
        </div>
      ) : (
        <div className="grid-2" style={{ alignItems: 'start', gap: '30px' }}>
          
          {/* Shipping Form */}
          <div className="notion-card" style={{ padding: '24px', backgroundColor: 'var(--card-bg)' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              1. Delivery Information
            </h3>

            {error && (
              <div className="notion-callout red" style={{ padding: '10px', marginBottom: '16px' }}>
                <span className="callout-emoji">🚨</span>
                <div className="callout-text" style={{ fontSize: '0.85rem' }}>{error}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px', color: 'var(--text-muted)' }}>Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={shipping.name} 
                  onChange={handleChange}
                  placeholder="Enter full name" 
                  className="notion-input" 
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px', color: 'var(--text-muted)' }}>Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={shipping.email} 
                  onChange={handleChange}
                  placeholder="email@example.com" 
                  className="notion-input" 
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px', color: 'var(--text-muted)' }}>Street Address</label>
                <input 
                  type="text" 
                  name="address"
                  value={shipping.address} 
                  onChange={handleChange}
                  placeholder="Apartment, suite, street address" 
                  className="notion-input" 
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px', color: 'var(--text-muted)' }}>City</label>
                  <input 
                    type="text" 
                    name="city"
                    value={shipping.city} 
                    onChange={handleChange}
                    placeholder="New York" 
                    className="notion-input" 
                    required
                  />
                </div>
                <div style={{ width: '120px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px', color: 'var(--text-muted)' }}>Postal Code</label>
                  <input 
                    type="text" 
                    name="postalCode"
                    value={shipping.postalCode} 
                    onChange={handleChange}
                    placeholder="10001" 
                    className="notion-input" 
                    required
                  />
                </div>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '20px', marginBottom: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                2. Payment Method
              </h3>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  type="button"
                  className="notion-btn"
                  onClick={() => setPaymentMethod('Credit Card')}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderColor: paymentMethod === 'Credit Card' ? 'var(--text-main)' : 'var(--border-color)',
                    backgroundColor: paymentMethod === 'Credit Card' ? 'var(--hover-bg)' : 'var(--card-bg)',
                    fontWeight: paymentMethod === 'Credit Card' ? '600' : '400'
                  }}
                >
                  💳 Credit Card
                </button>
                <button
                  type="button"
                  className="notion-btn"
                  onClick={() => setPaymentMethod('Cash on Delivery')}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderColor: paymentMethod === 'Cash on Delivery' ? 'var(--text-main)' : 'var(--border-color)',
                    backgroundColor: paymentMethod === 'Cash on Delivery' ? 'var(--hover-bg)' : 'var(--card-bg)',
                    fontWeight: paymentMethod === 'Cash on Delivery' ? '600' : '400'
                  }}
                >
                  💵 Cash on Delivery
                </button>
              </div>

              <button 
                type="submit" 
                className="notion-btn primary"
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  marginTop: '16px'
                }}
              >
                {isSubmitting ? 'Placing Order...' : `Place Order (₹${total.toFixed(2)})`}
              </button>
            </form>
          </div>

          {/* Receipt Panel */}
          <div className="notion-card" style={{ padding: '24px', backgroundColor: 'var(--bg-gray)' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              Order Items
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              {cartItems.map((item) => (
                <div key={item._id} style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      backgroundColor: '#fff',
                      borderRadius: '4px',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '2px'
                    }}>
                      <img src={item.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                      {item.name} <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span>
                    </span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, paddingTop: '10px', borderTop: '1px solid var(--border-color)', marginTop: '10px' }}>
                <span>Total Due</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
