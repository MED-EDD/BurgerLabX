import { useEffect, useState } from 'react'
import { api } from '../services/api'
import type { PageId } from '../types/Page'
import type { User } from '../types/User'
import styles from './UserProfilePage.module.css'

interface UserProfilePageProps {
  user: User
  onNavigate: (page: PageId) => void
}

interface ProfileOrder {
  id: string
  item: string
  date: string
  total: number
}

const mockOrders: ProfileOrder[] = [
  { id: 'ORD-1042', item: 'Neo Classic', date: '2026-03-01', total: 8.9 },
  { id: 'ORD-1038', item: 'Custom Lab Burger', date: '2026-02-25', total: 11.4 },
  { id: 'ORD-1021', item: 'Red Warning', date: '2026-02-18', total: 9.7 },
]

export function UserProfilePage({ user, onNavigate }: UserProfilePageProps) {
  const [orders, setOrders] = useState<ProfileOrder[]>(mockOrders)

  useEffect(() => {
    api.getOrders().then((result) => {
      if (result.ok && result.data.length > 0) {
        setOrders(
          result.data.map((order) => ({
            id: `ORD-${order.id}`,
            item: order.itemsSummary || 'BurgerLabX Order',
            date: order.date || 'Recent',
            total: order.total,
          })),
        )
      }
    }).catch(() => {
      // Keep local fallback orders until backend is available.
    })
  }, [])

  return (
    <div className="page">
      <h1 className="pageTitle">My Profile</h1>
      <p className="pageSubtitle">Account information and order history.</p>

      <div className={styles.layout}>
        <section className={`card ${styles.account}`}>
          <h2>Account</h2>
          <dl className={styles.info}>
            <div>
              <dt>Username</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{user.role}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="btn btnSecondary"
            onClick={() => onNavigate('login')}
          >
            Back to Login
          </button>
        </section>

        <section className={`card ${styles.orders}`}>
          <h2>Previous Orders</h2>
          <ul className={styles.orderList}>
            {orders.map((order) => (
              <li key={order.id} className={styles.orderItem}>
                <div>
                  <strong>{order.item}</strong>
                  <span className={styles.orderId}>{order.id}</span>
                </div>
                <div className={styles.orderMeta}>
                  <span>{order.date}</span>
                  <span className={styles.orderTotal}>
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
