import type {
  BurgerReactionType,
  PublishedCommunityBurger,
} from '../types/CommunityBurger'
import styles from './CommunityBurgerCard.module.css'

interface CommunityBurgerCardProps {
  burger: PublishedCommunityBurger
  disabled: boolean
  onReact: (type: BurgerReactionType) => void
}

export function CommunityBurgerCard({
  burger,
  disabled,
  onReact,
}: CommunityBurgerCardProps) {
  const preview = burger.ingredients.slice(0, 3)
  const extraCount = burger.ingredients.length - preview.length

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src="/images/samples/burger-custom.svg"
          alt=""
          className={styles.image}
        />
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{burger.name}</h3>

        <div className={styles.creator}>
          <span className={styles.nickname}>Created by {burger.creator}</span>
        </div>

        <div className={styles.stats}>
          <button
            type="button"
            className={`${styles.reactionButton} ${styles.likeButton} ${
              burger.currentUserReaction === 'LIKE' ? styles.selected : ''
            }`}
            aria-pressed={burger.currentUserReaction === 'LIKE'}
            disabled={disabled}
            onClick={() => onReact('LIKE')}
          >
            Like {burger.likes}
          </button>
          <button
            type="button"
            className={`${styles.reactionButton} ${styles.dislikeButton} ${
              burger.currentUserReaction === 'DISLIKE' ? styles.selected : ''
            }`}
            aria-pressed={burger.currentUserReaction === 'DISLIKE'}
            disabled={disabled}
            onClick={() => onReact('DISLIKE')}
          >
            Dislike {burger.dislikes}
          </button>
        </div>

        <p className={styles.ingredients}>
          {preview.join(' · ')}
          {extraCount > 0 && ` · +${extraCount} more`}
        </p>
      </div>
    </article>
  )
}
