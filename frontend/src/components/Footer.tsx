import { Logo } from './Logo'
import type { PageId } from '../types/Page'
import styles from './Footer.module.css'

interface FooterProps {
  onNavigate: (page: PageId) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo onNavigate={onNavigate} />
          <p className={styles.tagline}>
            A community-driven burger laboratory where creators build and the
            community votes for the best creations.
          </p>
        </div>

        <div className={styles.links}>
          <button type="button" onClick={() => onNavigate('builder')}>
            Create Burger
          </button>
          <button type="button" onClick={() => onNavigate('cart')}>
            Cart
          </button>
          <button type="button" onClick={() => onNavigate('login')}>
            Login
          </button>
        </div>

        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} BurgerLabX — University CS Project
        </p>
      </div>
    </footer>
  )
}
