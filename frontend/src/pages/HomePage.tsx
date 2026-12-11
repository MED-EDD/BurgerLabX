import { Logo } from '../components/Logo'
import { BurgerOfTheWeek } from '../components/BurgerOfTheWeek'
import { CommunityBurgerCard } from '../components/CommunityBurgerCard'
import { WhyBurgerLabX } from '../components/WhyBurgerLabX'
import { burgerOfTheWeek, topCommunityBurgers } from '../data/communityBurgers'
import type { PageId } from '../types/Page'
import styles from './HomePage.module.css'

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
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
        <h2 className="sectionTitle">Top Community Burgers</h2>
        <p className={styles.sectionSubtitle}>
          Discover the most loved creations from our burger laboratory community.
        </p>
        <div className={styles.grid}>
          {topCommunityBurgers.map((burger) => (
            <CommunityBurgerCard key={burger.id} burger={burger} />
          ))}
        </div>
      </section>

      <WhyBurgerLabX />
    </div>
  )
}
