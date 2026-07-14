import React, { useState } from 'react';

export default function Admin({
  products,
  orders,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus
}) {
  const [activeTab, setActiveTab] = useState('inventory');
  
  // Product Form State
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Fruits',
    price: '',
    unit: '1 kg',
    stock: '',
    image: '/images/apples.png',
    description: '',
    popular: false
  });

  // Handle Form Input Change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm({
      ...productForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Submit Product Form (Add or Edit)
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price || productForm.stock === '') return;

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      stock: Number(productForm.stock)
    };

    if (editingId) {
      await onUpdateProduct(editingId, payload);
      setEditingId(null);
    } else {
      await onAddProduct(payload);
      setIsAdding(false);
    }

    // Reset Form
    setProductForm({
      name: '',
      category: 'Fruits',
      price: '',
      unit: '1 kg',
      stock: '',
      image: '/images/apples.png',
      description: '',
      popular: false
    });
  };

  // Open Edit Mode
  const startEdit = (prod) => {
    setEditingId(prod._id);
    setProductForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      unit: prod.unit,
      stock: prod.stock,
      image: prod.image,
      description: prod.description || '',
      popular: prod.popular || false
    });
    setIsAdding(true);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsAdding(false);
    setProductForm({
      name: '',
      category: 'Fruits',
      price: '',
      unit: '1 kg',
      stock: '',
      image: '/images/apples.png',
      description: '',
      popular: false
    });
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Header */}
      <div className="page-header">
        <div className="page-title-row">
          <span className="page-emoji">⚙️</span>
          <span>Admin Workspace</span>
        </div>
        <p className="page-subtitle">Configure products catalog, stock levels, and fulfill orders.</p>
      </div>

      {/* Tabs Menu */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <button
          className="notion-btn"
          onClick={() => setActiveTab('inventory')}
          style={{
            fontWeight: activeTab === 'inventory' ? '600' : '400',
            backgroundColor: activeTab === 'inventory' ? 'var(--hover-bg)' : 'var(--card-bg)',
            borderColor: activeTab === 'inventory' ? 'var(--text-main)' : 'var(--border-color)'
          }}
        >
          📦 Inventory Manager
        </button>
        
        <button
          className="notion-btn"
          onClick={() => setActiveTab('orders')}
          style={{
            fontWeight: activeTab === 'orders' ? '600' : '400',
            backgroundColor: activeTab === 'orders' ? 'var(--hover-bg)' : 'var(--card-bg)',
            borderColor: activeTab === 'orders' ? 'var(--text-main)' : 'var(--border-color)'
          }}
        >
          🧾 Customer Orders ({orders.length})
        </button>
      </div>

      {/* INVENTORY TAB */}
      {activeTab === 'inventory' && (
        <div>
          {/* Add Product Toggle */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Store Products</h3>
            {!isAdding && (
              <button className="notion-btn blue-btn" onClick={() => setIsAdding(true)}>
                ➕ Add New Product
              </button>
            )}
          </div>

          {/* Add / Edit Form Panel */}
          {isAdding && (
            <div className="notion-card" style={{ padding: '20px', marginBottom: '24px', backgroundColor: 'var(--bg-gray)' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '16px' }}>
                {editingId ? '✏️ Edit Product' : '🆕 Add New Product'}
              </h4>
              
              <form onSubmit={handleProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '2', minWidth: '200px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Product Name</label>
                    <input
                      type="text"
                      name="name"
                      value={productForm.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Organic Blueberries"
                      className="notion-input"
                      required
                    />
                  </div>
                  
                  <div style={{ flex: '1', minWidth: '120px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Category</label>
                    <select
                      name="category"
                      value={productForm.category}
                      onChange={handleInputChange}
                      className="notion-select"
                      style={{ width: '100%', height: '38px' }}
                    >
                      <option>Fruits</option>
                      <option>Vegetables</option>
                      <option>Dairy & Eggs</option>
                      <option>Bakery</option>
                      <option>Beverages</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Price (₹)</label>
                    <input
                      type="number"
                      name="price"
                      value={productForm.price}
                      onChange={handleInputChange}
                      placeholder="3.99"
                      step="0.01"
                      className="notion-input"
                      required
                    />
                  </div>

                  <div style={{ flex: '1' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unit / Pack</label>
                    <input
                      type="text"
                      name="unit"
                      value={productForm.unit}
                      onChange={handleInputChange}
                      placeholder="e.g. 500g, 12 pcs"
                      className="notion-input"
                      required
                    />
                  </div>

                  <div style={{ flex: '1' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Initial Stock</label>
                    <input
                      type="number"
                      name="stock"
                      value={productForm.stock}
                      onChange={handleInputChange}
                      placeholder="30"
                      className="notion-input"
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '2', minWidth: '200px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Description</label>
                    <input
                      type="text"
                      name="description"
                      value={productForm.description}
                      onChange={handleInputChange}
                      placeholder="Short marketing description..."
                      className="notion-input"
                    />
                  </div>

                  <div style={{ flex: '1', minWidth: '150px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Image Source</label>
                    <select
                      name="image"
                      value={productForm.image}
                      onChange={handleInputChange}
                      className="notion-select"
                      style={{ width: '100%', height: '38px' }}
                    >
                      <option value="/images/apples.png">🍎 Apples Image</option>
                      <option value="/images/strawberries.png">🍓 Strawberries Image</option>
                      <option value="/images/milk.png">🥛 Milk Bottle Image</option>
                      <option value="/images/sourdough.png">🍞 Sourdough Bread Image</option>
                      <option value="/images/avocados.png">🥑 Avocados Image</option>
                      <option value="/images/spinach.png">🥬 Spinach Image</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '4px 0' }}>
                  <input
                    type="checkbox"
                    id="popular"
                    name="popular"
                    checked={productForm.popular}
                    onChange={handleInputChange}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <label htmlFor="popular" style={{ fontSize: '0.9rem', cursor: 'pointer' }}>Mark as Popular Item (adds tag badge)</label>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                  <button type="submit" className="notion-btn primary">
                    {editingId ? '💾 Save Changes' : '💾 Add Product'}
                  </button>
                  <button type="button" className="notion-btn" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.9rem',
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius)'
            }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--border-color)', backgroundColor: 'var(--bg-gray)' }}>
                  <th style={{ textAlign: 'left', padding: '12px' }}>Image</th>
                  <th style={{ textAlign: 'left', padding: '12px' }}>Name</th>
                  <th style={{ textAlign: 'left', padding: '12px' }}>Category</th>
                  <th style={{ textAlign: 'right', padding: '12px' }}>Price</th>
                  <th style={{ textAlign: 'left', padding: '12px' }}>Unit</th>
                  <th style={{ textAlign: 'right', padding: '12px' }}>Stock</th>
                  <th style={{ textAlign: 'center', padding: '12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {/* Image */}
                    <td style={{ padding: '8px 12px' }}>
                      <div style={{ width: '40px', height: '40px', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2px' }}>
                        <img src={prod.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                      </div>
                    </td>
                    {/* Name */}
                    <td style={{ padding: '12px', fontWeight: '500' }}>{prod.name}</td>
                    {/* Category */}
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        fontSize: '0.75rem',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        backgroundColor: 'var(--bg-gray)'
                      }}>{prod.category}</span>
                    </td>
                    {/* Price */}
                    <td style={{ padding: '12px', textAlign: 'right', fontWeight: '600' }}>₹{prod.price.toFixed(2)}</td>
                    {/* Unit */}
                    <td style={{ padding: '12px', color: 'var(--text-muted)' }}>{prod.unit}</td>
                    {/* Stock */}
                    <td style={{ padding: '12px', textAlign: 'right', fontWeight: '500', color: prod.stock < 10 ? '#D9730D' : 'inherit' }}>
                      {prod.stock}
                    </td>
                    {/* Actions */}
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button className="notion-btn" onClick={() => startEdit(prod)} style={{ padding: '4px 8px', fontSize: '0.8rem' }}>
                          ✏️ Edit
                        </button>
                        <button className="notion-btn danger" onClick={() => onDeleteProduct(prod._id)} style={{ padding: '4px 8px', fontSize: '0.8rem' }}>
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>Placed Orders</h3>
          
          {orders.length === 0 ? (
            <div className="notion-callout gray" style={{ padding: '30px', textAlign: 'center' }}>
              <span style={{ fontSize: '2.5rem' }}>📭</span>
              <p style={{ fontWeight: '500', marginTop: '10px' }}>No orders placed yet.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.9rem',
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-color)'
              }}>
                <thead>
                  <tr style={{ borderBottom: '1.5px solid var(--border-color)', backgroundColor: 'var(--bg-gray)' }}>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Order ID</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Customer</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Items</th>
                    <th style={{ textAlign: 'right', padding: '12px' }}>Total</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Method</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Fulfillment Status</th>
                    <th style={{ textAlign: 'left', padding: '12px' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((ord) => (
                    <tr key={ord._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      {/* ID */}
                      <td style={{ padding: '12px', fontFamily: 'monospace', fontSize: '0.8rem' }}>{ord._id}</td>
                      {/* Customer */}
                      <td style={{ padding: '12px' }}>
                        <div><b>{ord.user.name}</b></div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{ord.user.email}</div>
                      </td>
                      {/* Items */}
                      <td style={{ padding: '12px' }}>
                        <div style={{ fontSize: '0.85rem' }}>
                          {ord.items.map((it, idx) => (
                            <div key={idx}>
                              • {it.productName} <b>x{it.quantity}</b>
                            </div>
                          ))}
                        </div>
                      </td>
                      {/* Total */}
                      <td style={{ padding: '12px', textAlign: 'right', fontWeight: '600' }}>₹{ord.totalAmount.toFixed(2)}</td>
                      {/* Payment Method */}
                      <td style={{ padding: '12px', fontSize: '0.85rem' }}>{ord.paymentMethod}</td>
                      {/* Status */}
                      <td style={{ padding: '12px' }}>
                        <select
                          value={ord.status}
                          onChange={(e) => onUpdateOrderStatus(ord._id, e.target.value)}
                          className="notion-select"
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            padding: '4px 8px',
                            backgroundColor: 
                              ord.status === 'Delivered' ? 'var(--bg-green)' : 
                              ord.status === 'Shipped' ? 'var(--bg-blue)' : 
                              ord.status === 'Processing' ? 'var(--bg-orange)' : 'var(--bg-gray)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border-color)'
                          }}
                        >
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                        </select>
                      </td>
                      {/* Date */}
                      <td style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {new Date(ord.createdAt).toLocaleDateString()} {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
