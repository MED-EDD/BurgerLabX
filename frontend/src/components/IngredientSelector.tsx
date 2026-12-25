import type { Ingredient } from '../types/Ingredient'
import { getIngredientImage } from '../data/ingredients'
import styles from './IngredientSelector.module.css'

interface IngredientSelectorProps {
  title: string
  ingredients: Ingredient[]
  selectedIds: string[]
  onChange: (ids: string[]) => void
  multiple?: boolean
}

function getTagClass(tag: string) {
  if (tag === 'fresh') return styles.tagFresh
  if (tag === 'spicy') return styles.tagSpicy
  if (tag === 'special') return styles.tagSpecial
  return styles.tagClassic
}

export function IngredientSelector({
  title,
  ingredients,
  selectedIds,
  onChange,
  multiple = false,
}: IngredientSelectorProps) {
  const handleSelect = (id: string) => {
    if (multiple) {
      const isSelected = selectedIds.includes(id)
      onChange(
        isSelected ? selectedIds.filter((x) => x !== id) : [...selectedIds, id],
      )
      return
    }

    onChange([id])
  }

  return (
    <section className={styles.section}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.grid}>
        {ingredients.map((item) => {
          const isSelected = selectedIds.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.option} ${isSelected ? styles.selected : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              <img src={getIngredientImage(item.id, item.image)} alt="" className={styles.image} />
              <span className={styles.name}>{item.name}</span>
              <span className={styles.price}>+${item.price.toFixed(2)}</span>
              {item.tags && item.tags.length > 0 && (
                <span className={styles.tags}>
                  {item.tags.map((tag) => (
                    <span key={tag} className={`${styles.tag} ${getTagClass(tag)}`}>
                      {tag}
                    </span>
                  ))}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
