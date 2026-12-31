import { useEffect, useState } from 'react'
import { Logo } from '../components/Logo'
import { BurgerOfTheWeek } from '../components/BurgerOfTheWeek'
import { ProductCard } from '../components/ProductCard'
import { WhyBurgerLabX } from '../components/WhyBurgerLabX'
import { CommunityBurgerCard } from '../components/CommunityBurgerCard'
import { burgerOfTheWeek, topCommunityBurgers } from '../data/communityBurgers'
import { api } from '../services/api'
import type { BurgerReactionType, PublishedCommunityBurger } from '../types/CommunityBurger'
import type { PageId } from '../types/Page'
import type { Product } from '../types/Product'
import type { User } from '../types/User'
import styles from './HomePage.module.css'

interface HomePageProps {
  user: User | null
  onNavigate: (page: PageId) => void
  onAddToCart: (product: Product) => void
}

const recommendedProductIds = topCommunityBurgers.slice(-3).map(({ id }) => id)

export function HomePage({ user, onNavigate, onAddToCart }: HomePageProps) {
  const [burgers, setBurgers] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [communityBurgers, setCommunityBurgers] = useState<PublishedCommunityBurger[]>([])
  const [communityError, setCommunityError] = useState<string | null>(null)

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

  useEffect(() => {
    let active = true
    api.getPublishedCustomBurgers().then((result) => {
      if (!active) return
      if (result.ok) {
        setCommunityBurgers(result.data)
        setCommunityError(null)
      } else {
        setCommunityError(result.message)
      }
    }).catch((requestError: unknown) => {
      if (active) {
        setCommunityError(
          requestError instanceof Error ? requestError.message : 'Could not load community burgers.',
        )
      }
    })
    return () => {
      active = false
    }
  }, [user?.id])

  const handleReaction = async (burger: PublishedCommunityBurger, type: BurgerReactionType) => {
    const result = burger.currentUserReaction === type
      ? await api.removeBurgerReaction(burger.id)
      : await api.setBurgerReaction(burger.id, type)

    if (result.ok) {
      setCommunityBurgers((previous) =>
        previous.map((item) => item.id === result.data.id ? result.data : item),
      )
    } else {
      setCommunityError(result.status === 401 ? 'Log in as a customer to react.' : result.message)
      if (result.status === 401) onNavigate('login')
    }
  }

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

      <section className={`page ${styles.topBurgers}`}>
        <h2 className="sectionTitle">Community Creations</h2>
        <p className={styles.sectionSubtitle}>See what other customers have created and vote.</p>
        {communityError && <p role="alert">{communityError}</p>}
        <div className={styles.grid}>
          {communityBurgers.map((burger) => (
            <CommunityBurgerCard
              key={burger.id}
              burger={burger}
              disabled={!user || user.role !== 'customer'}
              onReact={(type) => void handleReaction(burger, type)}
            />
          ))}
        </div>
        {!user && communityBurgers.length > 0 && (
          <button type="button" className="btn btnSecondary" onClick={() => onNavigate('login')}>
            Log in to vote
          </button>
        )}
      </section>

      <WhyBurgerLabX />
    </div>
  )
}
