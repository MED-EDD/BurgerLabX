import { useState } from 'react'
import { api } from '../services/api'
import type { CartItem } from '../types/Cart'
import type { PageId } from '../types/Page'
import type { User } from '../types/User'
import styles from './CartPage.module.css'

interface CartPageProps {
  items: CartItem[]
  totalPrice: number
  user: User | null
  onSetQuantity: (productId: string, quantity: number) => void
  onRemoveItem: (productId: string) => void
  onClearCart: () => void
  onShowFeedback: (message: string) => void
  onNavigate: (page: PageId) => void
}

export function CartPage({
  items,
  totalPrice,
  user,
  onSetQuantity,
  onRemoveItem,
  onClearCart,
  onShowFeedback,
  onNavigate,
}: CartPageProps) {
  const [checkoutError, setCheckoutError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCheckout = async () => {
    setCheckoutError('')

    if (!user) {
      setCheckoutError('Please log in before checkout.')
      return
    }

    if (items.length === 0) {
      setCheckoutError('Your cart is empty.')
      return
    }

    setIsSubmitting(true)

    try {
      const result = await api.createOrder({
        items: items.map(({ product, quantity }) => ({
          ...(product.customIngredientIds
            ? {
                customBurgerName: product.name,
                customIngredientIds: product.customIngredientIds,
              }
            : { productId: product.id }),
          quantity,
        })),
      })

      if (!result.ok) {
        if (result.status === 404) {
          setCheckoutError(
            'Order service not found.',
          )
          return
        }
        setCheckoutError(result.message)
        return
      }

      onClearCart()
      onShowFeedback(`Order ${result.data.orderId} placed successfully`)
    } catch (error) {
      setCheckoutError(
        error instanceof Error
          ? error.message
          : 'Checkout is not available yet.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h1 className="pageTitle">Your Cart</h1>
        <div className={`card emptyState`}>
          <p>Your cart is empty.</p>
          <button
            type="button"
            className="btn btnPrimary"
            style={{ marginTop: '1rem' }}
            onClick={() => onNavigate('menu')}
          >
            Browse Menu
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="pageTitle">Your Cart</h1>
      <p className="pageSubtitle">Review your order before checkout.</p>

      <div className={styles.layout}>
        <div className={styles.items}>
          {items.map(({ product, quantity }) => (
            <article key={product.id} className={styles.item}>
              <img src={product.image} alt={product.name} className={styles.image} />

              <div className={styles.details}>
                <h3>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>
                <span className={styles.unitPrice}>
                  ${product.price.toFixed(2)} each
                </span>
              </div>

              <div className={styles.actions}>
                <label className={styles.quantity}>
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      onSetQuantity(product.id, Number(e.target.value))
                    }
                  />
                </label>
                <span className={styles.lineTotal}>
                  ${(product.price * quantity).toFixed(2)}
                </span>
                <button
                  type="button"
                  className="btn btnDanger"
                  onClick={() => onRemoveItem(product.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.totalRow}>
            <span>Total</span>
            <span className={styles.total}>${totalPrice.toFixed(2)}</span>
          </div>
          <button
            type="button"
            className="btn btnPrimary"
            onClick={handleCheckout}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Placing order...' : 'Checkout'}
          </button>
          <button type="button" className="btn btnSecondary" onClick={onClearCart}>
            Clear Cart
          </button>
          {checkoutError && <p className={styles.error}>{checkoutError}</p>}
          <p className={styles.note}>
            Checkout sends your order to BurgerLabX.
          </p>
        </aside>
      </div>
    </div>
  )
}
