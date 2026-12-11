import React, { useState } from 'react';
import { api } from '../services/api';
import type { Ingredient, IngredientTag, IngredientType } from '../types/Ingredient';

type Props = {
  /** Existing ingredient for edit mode */
  existing?: Ingredient;
  /** Callback after successful create / update */
  onSuccess?: (ingredient: Ingredient) => void;
};

export const IngredientForm: React.FC<Props> = ({ existing, onSuccess }) => {
  const [name, setName] = useState(existing?.name ?? '');
  const [type, setType] = useState<IngredientType>(existing?.type ?? 'bread');
  const [price, setPrice] = useState(existing?.price?.toString() ?? '');
  const [image, setImage] = useState(existing?.image ?? '');
  const [tags, setTags] = useState(existing?.tags?.join(', ') ?? '');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(existing);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (!name || !price) {
      setError('Name and price are required');
      setLoading(false);
      return;
    }
    const payload: Ingredient = {
      id: existing?.id ?? `i-${Date.now()}`,
      name,
      type,
      price: parseFloat(price),
      image,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean) as IngredientTag[],
    };
    try {
      const result = isEdit
        ? await api.updateIngredient(payload.id, payload)
        : await api.createIngredient(payload);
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
      <h3>{isEdit ? 'Edit' : 'Create'} Ingredient</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <label>
        Name:
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <br />
      <label>
        Type:
        <select value={type} onChange={e => setType(e.target.value as IngredientType)}>
          <option value="bread">Bread</option>
          <option value="meat">Meat</option>
          <option value="cheese">Cheese</option>
          <option value="sauce">Sauce</option>
          <option value="extra">Extra</option>
        </select>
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
        Tags (comma‑separated):
        <input type="text" value={tags} onChange={e => setTags(e.target.value)} />
      </label>
      <br />
      <button type="submit" disabled={loading}>
        {loading ? 'Saving…' : isEdit ? 'Update' : 'Create'}
      </button>
    </form>
  );
};
