import React, { useState } from 'react';
import { api } from '../services/api';
import type { OrderRequestItem, OrderRequest } from '../services/api';

/** Simple checkout form that builds an OrderRequest and POSTs to /orders */
export const OrderForm: React.FC = () => {
  const [items, setItems] = useState<OrderRequestItem[]>([]);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [price, setPrice] = useState('0');
  const [customIngredients, setCustomIngredients] = useState(''); // CSV
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string>('');

  const addItem = () => {
    if (!productId) return;
    const qty = parseInt(quantity, 10) || 1;
    const p = parseFloat(price) || 0;
    const ci = customIngredients
      .split(',')
      .map(i => i.trim())
      .filter(Boolean);
    setItems([...items, { productId, quantity: qty, price: p, customIngredients: ci }]);
    // reset fields
    setProductId('');
    setQuantity('1');
    setPrice('0');
    setCustomIngredients('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (items.length === 0) {
      setError('Add at least one item');
      setLoading(false);
      return;
    }
    const order: OrderRequest = { items, total: 0 };
    try {
      const result = await api.createOrder(order);
      if (result.ok) {
        setOrderId(result.data.orderId);
        setItems([]);
      } else {
        setError(result.message ?? 'Unexpected error');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unexpected error');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <h3>Create Order</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {orderId && <p>Order created: {orderId}</p>}
      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Product ID:
          <input type="text" value={productId} onChange={e => setProductId(e.target.value)} />
        </label>
        <label style={{ marginLeft: '0.5rem' }}>
          Qty:
          <input type="number" min="1" value={quantity} onChange={e => setQuantity(e.target.value)} />
        </label>
        <label style={{ marginLeft: '0.5rem' }}>
          Price (override if needed):
          <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} />
        </label>
        <label style={{ marginLeft: '0.5rem' }}>
          Custom Ingredients (CSV):
          <input type="text" value={customIngredients} onChange={e => setCustomIngredients(e.target.value)} />
        </label>
        <button type="button" onClick={addItem} style={{ marginLeft: '0.5rem' }}>
          Add Item
        </button>
      </div>
      <ul>
        {items.map((it, idx) => (
          <li key={idx}>
            {it.productId} × {it.quantity} (price: {it.price})
          </li>
        ))}
      </ul>
      <button type="submit" disabled={loading}>
        {loading ? 'Submitting…' : 'Create Order'}
      </button>
    </form>
  );
};
