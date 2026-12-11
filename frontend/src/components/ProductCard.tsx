import type { Product } from '../types/Product'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.name} className={styles.image} />
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.name}>{product.name}</h3>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
        </div>

        <p className={styles.description}>{product.description}</p>

        <ul className={styles.ingredients}>
          {product.ingredients.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <button
          type="button"
          className={`btn btnPrimary ${styles.addBtn}`}
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}
