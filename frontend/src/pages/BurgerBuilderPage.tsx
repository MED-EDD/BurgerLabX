import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { IngredientSelector } from '../components/IngredientSelector'
import { BurgerPreview } from '../components/BurgerPreview'
import { PriceSummary } from '../components/PriceSummary'
import type { Product } from '../types/Product'
import type { Ingredient, IngredientType } from '../types/Ingredient'
import styles from './BurgerBuilderPage.module.css'

const BASE_PRICE = 2.5

function getDefaultSelections(ingredients: Ingredient[]): Record<IngredientType, string[]> {
  const firstSelection = (type: IngredientType) => {
    const id = ingredients.find((ingredient) => ingredient.type === type)?.id
    return id ? [id] : []
  }

  return {
    bread: firstSelection('bread'),
    meat: firstSelection('meat'),
    cheese: firstSelection('cheese'),
    sauce: [],
    extra: [],
  }
}

interface BurgerBuilderPageProps {
  onAddToCart: (product: Product) => void
}

export function BurgerBuilderPage({ onAddToCart }: BurgerBuilderPageProps) {
  const [ingredientList, setIngredientList] = useState<Ingredient[]>([])
  const [selections, setSelections] = useState<Record<IngredientType, string[]>>({
    bread: [],
    meat: [],
    cheese: [],
    sauce: [],
    extra: [],
  })
  const [ingredientLoading, setIngredientLoading] = useState(true)
  const [ingredientError, setIngredientError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    api.getIngredients().then((result) => {
      if (!active) return

      if (result.ok) {
        setIngredientList(result.data)
        setSelections(getDefaultSelections(result.data))
      } else {
        setIngredientError(result.message)
      }
    }).catch((error: unknown) => {
      if (active) {
        setIngredientError(
          error instanceof Error ? error.message : 'Could not load ingredients.',
        )
      }
    }).finally(() => {
      if (active) setIngredientLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  const updateSelection = (type: IngredientType, ids: string[]) => {
    setSelections((previous) => ({ ...previous, [type]: ids }))
  }

  const allIds = Object.values(selections).flat()
  const selectedIngredients = ingredientList.filter((item) => allIds.includes(item.id))
  const ingredientsTotal = selectedIngredients.reduce((sum, item) => sum + item.price, 0)
  const totalPrice = BASE_PRICE + ingredientsTotal

  const handleAddToCart = () => {
    const customBurger: Product = {
      id: `custom-${Date.now()}`,
      name: 'Custom Lab Burger',
      description: 'A burger built in the BurgerLabX laboratory.',
      ingredients: selectedIngredients.map((item) => item.name),
      price: totalPrice,
      image: '/images/samples/burger-custom.svg',
      category: 'burger',
      customIngredientIds: selectedIngredients.map((item) => item.id),
    }
    onAddToCart(customBurger)
  }

  const byType = (type: IngredientType) =>
    ingredientList.filter((item) => item.type === type)

  return (
    <div className="page">
      <h1 className="pageTitle">Burger Builder</h1>
      <p className="pageSubtitle">
        Customize your burger layer by layer. Price updates in real time.
      </p>

      {ingredientLoading ? (
        <p role="status">Loading ingredients…</p>
      ) : ingredientError ? (
        <p role="alert">{ingredientError}</p>
      ) : ingredientList.length === 0 ? (
        <p role="status">No ingredients are available yet.</p>
      ) : (
        <div className={styles.layout}>
          <div className={styles.selectors}>
            <IngredientSelector
              title="Bread"
              ingredients={byType('bread')}
              selectedIds={selections.bread}
              onChange={(ids) => updateSelection('bread', ids)}
            />
            <IngredientSelector
              title="Meat"
              ingredients={byType('meat')}
              selectedIds={selections.meat}
              onChange={(ids) => updateSelection('meat', ids)}
            />
            <IngredientSelector
              title="Cheese"
              ingredients={byType('cheese')}
              selectedIds={selections.cheese}
              onChange={(ids) => updateSelection('cheese', ids)}
            />
            <IngredientSelector
              title="Sauces"
              ingredients={byType('sauce')}
              selectedIds={selections.sauce}
              onChange={(ids) => updateSelection('sauce', ids)}
              multiple
            />
            <IngredientSelector
              title="Extras"
              ingredients={byType('extra')}
              selectedIds={selections.extra}
              onChange={(ids) => updateSelection('extra', ids)}
              multiple
            />
          </div>

          <aside className={styles.sidebar}>
            <BurgerPreview selectedIngredients={selectedIngredients} />
            <PriceSummary total={totalPrice} onAddToCart={handleAddToCart} />
          </aside>
        </div>
      )}
    </div>
  )
}
