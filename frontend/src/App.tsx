import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { FeedbackToast } from './components/FeedbackToast'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'
import { BurgerBuilderPage } from './pages/BurgerBuilderPage'
import { CartPage } from './pages/CartPage'
import { LoginPage } from './pages/LoginPage'
import { UserProfilePage } from './pages/UserProfilePage'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import type { CartItem } from './types/Cart'
import type { PageId } from './types/Page'
import type { Product } from './types/Product'
import type { User } from './types/User'
import { api } from './services/api'
import styles from './styles/AppLayout.module.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    api.checkSession().then((result) => {
      if (result.ok && result.data.user) {
        setUser(result.data.user)
      }
    }).catch(() => {
      // Backend not available yet; stay logged out.
    })
  }, [])

  useEffect(() => {
    if (!feedbackMessage) return

    const timer = setTimeout(() => setFeedbackMessage(null), 3000)
    return () => clearTimeout(timer)
  }, [feedbackMessage])

  const showFeedback = (message: string) => {
    setFeedbackMessage(message)
  }

  const navigate = (page: PageId) => {
    if (page === 'profile' && (!user || user.role !== 'customer')) {
      setCurrentPage('login')
      return
    }

    if (page === 'admin' && (!user || user.role !== 'admin')) {
      setCurrentPage('login')
      return
    }

    setCurrentPage(page)
  }

  const addItem = (product: Product) => {
    setCartItems((previous) => {
      const existing = previous.find((item) => item.product.id === product.id)
      if (!existing) return [...previous, { product, quantity: 1 }]
      return previous.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
    showFeedback(`${product.name} added to cart`)
  }

  const removeItem = (productId: string) => {
    const item = cartItems.find((entry) => entry.product.id === productId)
    setCartItems((previous) =>
      previous.filter((entry) => entry.product.id !== productId),
    )
    if (item) {
      showFeedback(`${item.product.name} removed from cart`)
    }
  }

  const setQuantity = (productId: string, quantity: number) => {
    const safeQuantity = Number.isFinite(quantity) ? Math.max(1, quantity) : 1
    setCartItems((previous) =>
      previous.map((item) =>
        item.product.id === productId ? { ...item, quantity: safeQuantity } : item,
      ),
    )
  }

  const clearCart = () => {
    if (cartItems.length === 0) return
    setCartItems([])
    showFeedback('Cart cleared')
  }

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser)
    showFeedback(`Welcome back, ${loggedInUser.name}`)
    setCurrentPage(loggedInUser.role === 'admin' ? 'admin' : 'profile')
  }

  const handleLogout = async () => {
    try {
      const result = await api.logout()
      if (!result.ok) {
        showFeedback(result.message)
        return
      }
    } catch (error) {
      showFeedback(error instanceof Error ? error.message : 'Logout failed.')
      return
    }
    setUser(null)
    showFeedback('You have been logged out')
    setCurrentPage('home')
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0,
  )

  let pageContent = null

  if (currentPage === 'home') {
    pageContent = <HomePage user={user} onNavigate={navigate} onAddToCart={addItem} />
  } else if (currentPage === 'menu') {
    pageContent = <MenuPage onAddToCart={addItem} />
  } else if (currentPage === 'builder') {
    pageContent = <BurgerBuilderPage onAddToCart={addItem} />
  } else if (currentPage === 'cart') {
    pageContent = (
      <CartPage
        items={cartItems}
        totalPrice={totalPrice}
        user={user}
        onSetQuantity={setQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        onShowFeedback={showFeedback}
        onNavigate={navigate}
      />
    )
  } else if (currentPage === 'login') {
    pageContent = <LoginPage onLogin={handleLogin} onNavigate={navigate} />
  } else if (currentPage === 'profile' && user && user.role === 'customer') {
    pageContent = <UserProfilePage user={user} onNavigate={navigate} />
  } else if (currentPage === 'admin' && user && user.role === 'admin') {
    pageContent = <AdminDashboardPage />
  } else {
    pageContent = <LoginPage onLogin={handleLogin} onNavigate={navigate} />
  }

  return (
    <div className={styles.app}>
      <Navbar
        currentPage={currentPage}
        totalItems={totalItems}
        user={user}
        onNavigate={navigate}
        onLogout={handleLogout}
      />
      <main className={styles.main}>{pageContent}</main>
      <Footer onNavigate={navigate} />
      <FeedbackToast message={feedbackMessage} />
    </div>
  )
}
