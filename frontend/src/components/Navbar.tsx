import { Logo } from './Logo'
import type { PageId } from '../types/Page'
import type { User } from '../types/User'
import styles from './Navbar.module.css'

interface NavbarProps {
  currentPage: PageId
  totalItems: number
  user: User | null
  onNavigate: (page: PageId) => void
  onLogout: () => void
}

interface NavLinkItem {
  page: PageId
  label: string
}

const baseLinks: NavLinkItem[] = [
  { page: 'home', label: 'Home' },
  { page: 'menu', label: 'Menu' },
  { page: 'builder', label: 'Create Burger' },
  { page: 'cart', label: 'Orders' },
]

export function Navbar({
  currentPage,
  totalItems,
  user,
  onNavigate,
  onLogout,
}: NavbarProps) {
  const links = [...baseLinks]

  if (user?.role === 'customer') {
    links.push({ page: 'profile', label: 'Profile' })
  }

  if (user?.role === 'admin') {
    links.push({ page: 'admin', label: 'Admin' })
  }

  if (!user) {
    links.push({ page: 'login', label: 'Login' })
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo onNavigate={onNavigate} />
          <span className={styles.wordmark} aria-label="BurgerLabX">
            <span>Burger</span><span className={styles.wordmarkAccent}>LabX</span>
          </span>
        </div>

        <nav className={styles.nav}>
          {links.map((link) => (
            <button
              key={link.page}
              type="button"
              className={
                currentPage === link.page
                  ? `${styles.link} ${styles.active}`
                  : styles.link
              }
              onClick={() => onNavigate(link.page)}
            >
              {link.label}
              {link.page === 'cart' && totalItems > 0 && (
                <span className={styles.badge}>{totalItems}</span>
              )}
            </button>
          ))}
          {user && (
            <button type="button" className={styles.logoutBtn} onClick={onLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
