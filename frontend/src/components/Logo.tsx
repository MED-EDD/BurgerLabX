import type { PageId } from '../types/Page'
import styles from './Logo.module.css'

interface LogoProps {
  light?: boolean
  onNavigate?: (page: PageId) => void
}

export function Logo({ light = false, onNavigate }: LogoProps) {
  return (
    <button
      type="button"
      className={`${styles.logo} ${light ? styles.light : ''}`}
      onClick={() => onNavigate?.('home')}
      aria-label="BurgerLabX home"
    >
      <img src="/images/logo-transparent.png" alt="BurgerLabX" className={styles.image} />
    </button>
  )
}
