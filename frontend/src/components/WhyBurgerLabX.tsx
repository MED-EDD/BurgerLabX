import styles from './WhyBurgerLabX.module.css'

const features = [
  {
    icon: '🧪',
    title: 'Fully Customizable',
    text: 'Build every layer your way — bread, meat, cheese, sauces, and extras.',
  },
  {
    icon: '⭐',
    title: 'Community Rated',
    text: 'The best creations rise to the top. Vote, rate, and discover favorites.',
  },
  {
    icon: '🚀',
    title: 'Premium Ingredients',
    text: 'Lab-selected ingredients for a clean, premium burger experience.',
  },
]

export function WhyBurgerLabX() {
  return (
    <section className={styles.section}>
      <div className="page">
        <h2 className="sectionTitle">Why BurgerLabX</h2>
        <p className={styles.subtitle}>
          A startup-style burger lab where creators build and the community decides.
        </p>

        <div className={styles.grid}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.card}>
              <span className={styles.icon}>{feature.icon}</span>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.text}>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
