import type { Ingredient } from '../types/Ingredient'
import styles from './BurgerPreview.module.css'

interface BurgerPreviewProps {
  selectedIngredients: Ingredient[]
}

export function BurgerPreview({ selectedIngredients }: BurgerPreviewProps) {
  return (
    <div className={styles.preview}>
      <div className={styles.labFrame}>
        <span className={styles.label}>Lab Preview</span>

        <img
          src="/images/samples/burger-custom.svg"
          alt="Custom burger preview"
          className={styles.image}
        />
      </div>

      {selectedIngredients.length > 0 && (
        <ul className={styles.list}>
          {selectedIngredients.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
