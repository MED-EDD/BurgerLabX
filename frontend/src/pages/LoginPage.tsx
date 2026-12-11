import { useState } from 'react'
import { api } from '../services/api'
import type { PageId } from '../types/Page'
import type { User } from '../types/User'
import styles from './LoginPage.module.css'

interface LoginPageProps {
  onLogin: (user: User) => void
  onNavigate: (page: PageId) => void
}

export function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setIsSubmitting(true)

    try {
      const result = await api.login({ email, password })

      if (result.ok) {
        onLogin(result.data.user)
        setIsSubmitting(false)
        return
      }

      setError(result.message || 'Invalid email or password.')
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Invalid email or password.')
    }

    setIsSubmitting(false)
  }

  return (
    <div className="page">
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h1 className="pageTitle">Login</h1>
          <p className="pageSubtitle">Access your BurgerLabX account.</p>
        </div>

        <form className={`card ${styles.form}`} onSubmit={handleSubmit}>
          <div className="formGroup">
            <label htmlFor="email">Username / Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="formGroup">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btnPrimary" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>

          {error && <p className={styles.error}>{error}</p>}

          <p className={styles.hint}>
            Demo customer: user@burgerlabx.com / user123
            <br />
            Demo admin: admin@burgerlabx.com / admin123
          </p>
        </form>

        <p className={styles.profileLink}>
          <button type="button" onClick={() => onNavigate('profile')}>
            Customer profile (requires login)
          </button>
        </p>
      </div>
    </div>
  )
}
