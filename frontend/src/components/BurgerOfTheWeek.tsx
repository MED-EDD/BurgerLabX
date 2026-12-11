import type { CommunityBurger } from '../types/CommunityBurger'
import type { PageId } from '../types/Page'
import { StarRating } from './StarRating'
import styles from './BurgerOfTheWeek.module.css'

interface BurgerOfTheWeekProps {
  burger: CommunityBurger
  onNavigate: (page: PageId) => void
}

export function BurgerOfTheWeek({ burger, onNavigate }: BurgerOfTheWeekProps) {
  return (
    <section className={styles.section}>
      <div className="page">
        <span className={styles.badge}>Burger of the Week</span>
        <h2 className="sectionTitle">Community Favorite</h2>

        <div className={styles.card}>
          <div className={styles.imageSide}>
            <img src={burger.image} alt={burger.name} className={styles.image} />
          </div>

          <div className={styles.details}>
            <h3 className={styles.name}>{burger.name}</h3>

            <div className={styles.creator}>
              <img
                src={burger.creator.avatar}
                alt={burger.creator.nickname}
                className={styles.avatar}
              />
              <div>
                <span className={styles.creatorLabel}>Created by</span>
                <span className={styles.nickname}>{burger.creator.nickname}</span>
              </div>
            </div>

            <div className={styles.ratingRow}>
              <StarRating rating={burger.rating} showValue />
              <span className={styles.ratingCount}>
                ({burger.ratingCount} ratings)
              </span>
            </div>

            <ul className={styles.ingredients}>
              {burger.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className={styles.footer}>
              <span className={styles.price}>${burger.price.toFixed(2)}</span>
              <button
                type="button"
                className="btn btnPrimary"
                onClick={() => onNavigate('builder')}
              >
                Create Your Own
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
