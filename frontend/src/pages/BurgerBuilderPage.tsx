import { useEffect, useState } from 'react'
import { ingredients as initialIngredients } from '../data/ingredients'
import { api } from '../services/api'
import { IngredientSelector } from '../components/IngredientSelector'
import { BurgerPreview } from '../components/BurgerPreview'
import { PriceSummary } from '../components/PriceSummary'
import type { Product } from '../types/Product'
import type { Ingredient, IngredientType } from '../types/Ingredient'
import styles from './BurgerBuilderPage.module.css'

const BASE_PRICE = 2.5

const defaultSelections: Record<IngredientType, string[]> = {
  bread: ['brioche'],
  meat: ['beef'],
  cheese: ['cheddar'],
  sauce: [],
  extra: [],
}

interface BurgerBuilderPageProps {
  onAddToCart: (product: Product) => void
}

export function BurgerBuilderPage({ onAddToCart }: BurgerBuilderPageProps) {
  const [ingredientList, setIngredientList] = useState<Ingredient[]>(initialIngredients)
  const [selections, setSelections] = useState(defaultSelections)

  useEffect(() => {
    api.getIngredients().then((result) => {
      if (result.ok && result.data.length > 0) {
        setIngredientList(result.data)
      }
    }).catch(() => {
      // Keep local fallback data until backend is available.
    })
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
      image: '/images/burger-custom.svg',
      category: 'burger',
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
    </div>
  )
}
