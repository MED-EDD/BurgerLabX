import { useEffect, useState } from 'react'
import { Logo } from '../components/Logo'
import { BurgerOfTheWeek } from '../components/BurgerOfTheWeek'
import { ProductCard } from '../components/ProductCard'
import { WhyBurgerLabX } from '../components/WhyBurgerLabX'
import { burgerOfTheWeek, topCommunityBurgers } from '../data/communityBurgers'
import { api } from '../services/api'
import type { PageId } from '../types/Page'
import type { Product } from '../types/Product'
import styles from './HomePage.module.css'

interface HomePageProps {
  onNavigate: (page: PageId) => void
  onAddToCart: (product: Product) => void
}

const recommendedProductIds = topCommunityBurgers.slice(-3).map(({ id }) => id)

export function HomePage({ onNavigate, onAddToCart }: HomePageProps) {
  const [burgers, setBurgers] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    api.getProducts('burger').then((result) => {
      if (!active) return
      if (!result.ok) {
        setError(result.message)
        return
      }
      const productsById = new Map(result.data.map((product) => [product.id, product]))
      setBurgers(
        recommendedProductIds.flatMap((id) => {
          const product = productsById.get(id)
          return product ? [product] : []
        }),
      )
    }).catch((requestError: unknown) => {
      if (active) {
        setError(requestError instanceof Error ? requestError.message : 'Could not load recommendations.')
      }
    }).finally(() => {
      if (active) setLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <Logo light onNavigate={onNavigate} />
          <h1 className={styles.heroTitle}>Create the Burger Everyone Will Love</h1>
          <p className={styles.heroSubtitle}>
            Join the community. Build your burger, share your creation, and vote
            for the best lab experiments.
          </p>
          <button
            type="button"
            className={`btn btnPrimary ${styles.cta}`}
            onClick={() => onNavigate('builder')}
          >
            Start Creating
          </button>
        </div>
      </section>

      <BurgerOfTheWeek burger={burgerOfTheWeek} onNavigate={onNavigate} />

      <section className={`page ${styles.topBurgers}`}>
        <h2 className="sectionTitle">Burgers Recommended by Our Lab</h2>
        <p className={styles.sectionSubtitle}>
          Explore the burgers our lab recommends.
        </p>
        <div className={styles.grid}>
          {loading ? (
            <p role="status">Loading recommendations…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : burgers.length === 0 ? (
            <p role="status">No lab recommendations available right now.</p>
          ) : (
            burgers.map((burger) => (
              <ProductCard key={burger.id} product={burger} onAddToCart={onAddToCart} />
            ))
          )}
        </div>
      </section>

      <WhyBurgerLabX />
    </div>
  )
}
