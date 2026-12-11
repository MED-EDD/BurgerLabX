import styles from './StarRating.module.css'

interface StarRatingProps {
  rating: number
  showValue?: boolean
}

export function StarRating({ rating, showValue = false }: StarRatingProps) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0)

  return (
    <div className={styles.rating}>
      <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
        {'★'.repeat(fullStars)}
        {hasHalf && '½'}
        {'☆'.repeat(emptyStars)}
      </span>
      {showValue && <span className={styles.value}>{rating.toFixed(1)}</span>}
    </div>
  )
}
