import React, { useState } from 'react';
import { api } from '../services/api';
import type { OrderRequestItem, OrderRequest } from '../services/api';

/** Simple checkout form that builds an OrderRequest and POSTs to /orders */
export const OrderForm: React.FC = () => {
  const [items, setItems] = useState<OrderRequestItem[]>([]);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string>('');

  const addItem = () => {
    if (!productId) return;
    const qty = parseInt(quantity, 10) || 1;
    setItems([...items, { productId, quantity: qty }]);
    setProductId('');
    setQuantity('1');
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
    const order: OrderRequest = { items };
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
        <button type="button" onClick={addItem} style={{ marginLeft: '0.5rem' }}>
          Add Item
        </button>
      </div>
      <ul>
        {items.map((it, idx) => (
          <li key={idx}>
            {it.productId} × {it.quantity}
          </li>
        ))}
      </ul>
      <button type="submit" disabled={loading}>
        {loading ? 'Submitting…' : 'Create Order'}
      </button>
    </form>
  );
};
