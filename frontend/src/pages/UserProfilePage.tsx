import { useEffect, useState } from 'react'
import { CustomBurgerForm } from '../components/CustomBurgerForm'
import { api } from '../services/api'
import type { CustomBurger } from '../services/api'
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

export function UserProfilePage({ user, onNavigate }: UserProfilePageProps) {
  const [orders, setOrders] = useState<ProfileOrder[]>([])
  const [ordersError, setOrdersError] = useState<string | null>(null)
  const [customBurgers, setCustomBurgers] = useState<CustomBurger[]>([])
  const [customBurgerError, setCustomBurgerError] = useState<string | null>(null)

  useEffect(() => {
    api.getOrders().then((result) => {
      if (result.ok && result.data.length > 0) {
        setOrders(
          result.data.map((order) => ({
            id: `ORD-${order.id}`,
            item: order.itemsSummary || 'BurgerLabX Order',
            date: new Date(order.createdAt).toLocaleDateString(),
            total: order.total,
          })),
        )
      } else if (result.ok) {
        setOrders([])
      } else {
        setOrdersError(result.message)
      }
    }).catch((error: unknown) => {
      setOrdersError(error instanceof Error ? error.message : 'Could not load orders.')
    })
  }, [])

  const refreshCustomBurgers = async () => {
    const result = await api.getMyCustomBurgers()
    if (result.ok) {
      setCustomBurgers(result.data)
      setCustomBurgerError(null)
    } else {
      setCustomBurgerError(result.message)
    }
  }

  useEffect(() => {
    refreshCustomBurgers().catch((error: unknown) => {
      setCustomBurgerError(error instanceof Error ? error.message : 'Could not load your burgers.')
    })
  }, [user.id])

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
          {ordersError && <p role="alert">{ordersError}</p>}
          <ul className={styles.orderList}>
            {orders.length === 0 && !ordersError && <li>No orders yet.</li>}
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

      <section className="card">
        <h2>My Custom Burgers</h2>
        <CustomBurgerForm onSuccess={() => void refreshCustomBurgers()} />
        {customBurgerError && <p role="alert">{customBurgerError}</p>}
        <ul>
          {customBurgers.map((burger) => (
            <li key={burger.id}>
              <strong>{burger.name}</strong> — {burger.status}: {burger.ingredients}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
