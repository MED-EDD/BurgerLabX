import { useState } from 'react'
import { api } from '../services/api'
import type { CustomBurger } from '../services/api'

interface CustomBurgerFormProps {
  onSuccess?: (burger: CustomBurger) => void
}

export function CustomBurgerForm({ onSuccess }: CustomBurgerFormProps) {
  const [name, setName] = useState('')
  const [ingredientIds, setIngredientIds] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    const ids = ingredientIds.split(',').map((id) => id.trim()).filter(Boolean)
    if (!name.trim()) {
      setError('Burger name is required.')
      return
    }
    if (ids.length === 0) {
      setError('Select at least one ingredient ID.')
      return
    }

    setLoading(true)
    try {
      const result = await api.createCustomBurger({
        name: name.trim(),
        ingredientIds: ids,
      })
      if (!result.ok) {
        setError(result.message)
        return
      }

      onSuccess?.(result.data)
      setName('')
      setIngredientIds('')
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not submit burger.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Submit a Custom Burger</h3>
      <div className="formGroup">
        <label htmlFor="custom-burger-name">Burger name</label>
        <input
          id="custom-burger-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={120}
          required
        />
      </div>
      <div className="formGroup">
        <label htmlFor="custom-burger-ingredients">Ingredient IDs (comma-separated)</label>
        <input
          id="custom-burger-ingredients"
          type="text"
          value={ingredientIds}
          onChange={(event) => setIngredientIds(event.target.value)}
          placeholder="brioche, beef, cheddar"
          required
        />
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="btn btnPrimary" disabled={loading}>
        {loading ? 'Submitting…' : 'Submit for review'}
      </button>
    </form>
  )
}
