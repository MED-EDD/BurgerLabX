import type { CommunityBurger } from '../types/CommunityBurger'
import { StarRating } from './StarRating'
import styles from './CommunityBurgerCard.module.css'

interface CommunityBurgerCardProps {
  burger: CommunityBurger
}

export function CommunityBurgerCard({ burger }: CommunityBurgerCardProps) {
  const preview = burger.ingredients.slice(0, 3)
  const extraCount = burger.ingredients.length - preview.length

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={burger.image} alt={burger.name} className={styles.image} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{burger.name}</h3>

        <div className={styles.creator}>
          <img
            src={burger.creator.avatar}
            alt={burger.creator.nickname}
            className={styles.avatar}
          />
          <span className={styles.nickname}>{burger.creator.nickname}</span>
        </div>

        <div className={styles.stats}>
          <StarRating rating={burger.rating} showValue />
          <span className={styles.likes}>♥ {burger.likes}</span>
        </div>

        <p className={styles.ingredients}>
          {preview.join(' · ')}
          {extraCount > 0 && ` · +${extraCount} more`}
        </p>
      </div>
    </article>
  )
}
