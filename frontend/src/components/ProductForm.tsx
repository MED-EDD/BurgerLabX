import React, { useState } from 'react';
import { api } from '../services/api';
import type { Product, ProductCategory } from '../types/Product';

type Props = {
  /** If provided, the form works in edit mode for this product */
  existing?: Product;
  /** Callback after successful create / update */
  onSuccess?: (product: Product) => void;
};

export const ProductForm: React.FC<Props> = ({ existing, onSuccess }) => {
  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [ingredients, setIngredients] = useState(existing?.ingredients?.join(', ') ?? '');
  const [price, setPrice] = useState(existing?.price?.toString() ?? '');
  const [image, setImage] = useState(existing?.image ?? '');
  const [category, setCategory] = useState<ProductCategory>(existing?.category ?? 'burger');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(existing);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // basic validation
    if (!name || !price) {
      setError('Name and price are required');
      setLoading(false);
      return;
    }
    const productPayload: Product = {
      id: existing?.id ?? `p-${Date.now()}`,
      name,
      description,
      ingredients: ingredients.split(',').map(i => i.trim()).filter(Boolean),
      price: parseFloat(price),
      image,
      category,
    };
    try {
      const result = isEdit
        ? await api.updateProduct(productPayload.id, productPayload)
        : await api.createProduct(productPayload);
      if (result.ok) {
        onSuccess?.(result.data);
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
      <h3>{isEdit ? 'Edit' : 'Create'} Product</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <label>
        Name:
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <br />
      <label>
        Description:
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </label>
      <br />
      <label>
        Ingredients (comma‑separated IDs):
        <input type="text" value={ingredients} onChange={e => setIngredients(e.target.value)} />
      </label>
      <br />
      <label>
        Price:
        <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required />
      </label>
      <br />
      <label>
        Image URL:
        <input type="text" value={image} onChange={e => setImage(e.target.value)} />
      </label>
      <br />
      <label>
        Category:
        <select value={category} onChange={e => setCategory(e.target.value as ProductCategory)}>
          <option value="burger">Burger</option>
          <option value="side">Side</option>
          <option value="drink">Drink</option>
          <option value="dessert">Dessert</option>
        </select>
      </label>
      <br />
      <button type="submit" disabled={loading}>
        {loading ? 'Saving…' : isEdit ? 'Update' : 'Create'}
      </button>
    </form>
  );
};
