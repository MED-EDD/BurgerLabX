import type { Product } from '../types/Product'
import { ProductCard } from './ProductCard'
import styles from './ProductList.module.css'

interface ProductListProps {
  products: Product[]
  onAddToCart: (product: Product) => void
}

export function ProductList({ products, onAddToCart }: ProductListProps) {
  if (products.length === 0) {
    return <p className="emptyState">No products available right now.</p>
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}
