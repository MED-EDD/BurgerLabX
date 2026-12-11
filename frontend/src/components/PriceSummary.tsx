import styles from './PriceSummary.module.css'

interface PriceSummaryProps {
  total: number
  onAddToCart: () => void
}

export function PriceSummary({ total, onAddToCart }: PriceSummaryProps) {
  return (
    <div className={styles.summary}>
      <div className={styles.row}>
        <span className={styles.label}>Total price</span>
        <span className={styles.total}>${total.toFixed(2)}</span>
      </div>
      <button type="button" className="btn btnPrimary" onClick={onAddToCart}>
        Add Custom Burger to Cart
      </button>
    </div>
  )
}
