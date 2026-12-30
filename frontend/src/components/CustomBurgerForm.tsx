import React, { useState } from 'react';
import { api } from '../services/api';

/**
 * Simple form for customers to create a custom burger.
 * It sends a POST to /custom-burgers with { name, ingredientIds }.
 * The component does not know the full list of ingredient IDs – for a real UI
 * you would fetch them and render a selector. Here we keep it minimal: a
 * textarea where the user can paste comma‑separated ingredient IDs.
 */
type Props = {
  userId: string;
  /** Callback after a successful creation – receives the created object (any). */
  onSuccess?: (burger: any) => void;
};

export const CustomBurgerForm: React.FC<Props> = ({ userId, onSuccess }) => {
  const [name, setName] = useState('');
  const [ingredientIds, setIngredientIds] = useState(''); // CSV string
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (!name) {
      setError('Name is required');
      setLoading(false);
      return;
    }
    const ids = ingredientIds
      .split(',')
      .map(id => id.trim())
      .filter(Boolean);
    const payload = { name, ingredientIds: ids, userId };
    try {
      const result = await api.createCustomBurger(payload);
      if (result.ok) {
        onSuccess?.(result.data);
        setName('');
        setIngredientIds('');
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
      <h3>Create Custom Burger</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <label>
        Burger Name:
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <br />
      <label>
        Ingredient IDs (comma‑separated):
        <textarea value={ingredientIds} onChange={e => setIngredientIds(e.target.value)} rows={3} />
      </label>
      <br />
      <button type="submit" disabled={loading}>
        {loading ? 'Saving…' : 'Create'}
      </button>
    </form>
  );
};
