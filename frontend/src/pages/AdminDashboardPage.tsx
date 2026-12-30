import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Product } from '../types/Product';
import type { Ingredient } from '../types/Ingredient';
import { FeedbackToast } from '../components/FeedbackToast';
import type { BackendOrder } from '../services/api';
import type { CustomBurger } from '../services/api'; // any type (backend returns object)
import styles from './AdminDashboardPage.module.css';
import { ProductForm } from '../components/ProductForm';
import { IngredientForm } from '../components/IngredientForm';
import { CustomBurgerForm } from '../components/CustomBurgerForm';

/**
 * Admin dashboard – CRUD UI prepared for future backend integration.
 * No routing is introduced; all forms are rendered inline for simplicity.
 */
interface AdminDashboardPageProps {
  userId: string
}

export function AdminDashboardPage({ userId }: AdminDashboardPageProps) {
  const [productList, setProductList] = useState<Product[]>([]);
  const [ingredientList, setIngredientList] = useState<Ingredient[]>([]);
  const [orderList, setOrderList] = useState<BackendOrder[]>([]);
  const [customBurgers, setCustomBurgers] = useState<CustomBurger[]>([]);
  const [ingredientsLoading, setIngredientsLoading] = useState(true);
  const [ingredientError, setIngredientError] = useState<string | null>(null);
  const [ingredientFeedback, setIngredientFeedback] = useState<string | null>(null);

  // Data loading on mount
  useEffect(() => {
    let active = true;
    const ignore = () => { /* Backend not available yet. */ };
    api.getProducts().then(r => { if (r.ok) setProductList(r.data); }).catch(ignore);
    api.getIngredients().then(result => {
      if (!active) return;
      if (result.ok) {
        setIngredientList(result.data);
        setIngredientError(null);
      } else {
        setIngredientError(result.message);
      }
    }).catch(error => {
      if (active) {
        setIngredientError(error instanceof Error ? error.message : 'Could not load ingredients.');
      }
    }).finally(() => {
      if (active) setIngredientsLoading(false);
    });
    api.getOrders().then(r => { if (r.ok) setOrderList(r.data); }).catch(ignore);
    api.getAllCustomBurgers().then(r => { if (r.ok) setCustomBurgers(r.data); }).catch(ignore);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ingredientFeedback) return;

    const timer = setTimeout(() => setIngredientFeedback(null), 3000);
    return () => clearTimeout(timer);
  }, [ingredientFeedback]);

  // Helpers to refresh after mutation
  const ignore = () => { /* Backend not available yet. */ };
  const refreshProducts = () => api.getProducts().then(r => { if (r.ok) setProductList(r.data); }).catch(ignore);
  const refreshIngredients = async (): Promise<boolean> => {
    try {
      const result = await api.getIngredients();
      if (result.ok) {
        setIngredientList(result.data);
        setIngredientError(null);
        return true;
      }

      setIngredientError(result.message);
      setIngredientFeedback(result.message);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not refresh ingredients.';
      setIngredientError(message);
      setIngredientFeedback(message);
    }
    return false;
  };
  const ingredientSaved = async () => {
    if (await refreshIngredients()) setIngredientFeedback('Ingredient saved.');
  };
  const refreshOrders = () => api.getOrders().then(r => { if (r.ok) setOrderList(r.data); }).catch(ignore);
  const refreshCustomBurgers = () => api.getAllCustomBurgers().then(r => { if (r.ok) setCustomBurgers(r.data); }).catch(ignore);

  // Admin CRUD actions
  const deleteProduct = async (id: string) => { try { const r = await api.deleteProduct(id); if (r.ok) refreshProducts(); } catch { /* pending */ } };
  const deleteIngredient = async (id: string) => {
    try {
      const result = await api.deleteIngredient(id);
      if (!result.ok) {
        setIngredientError(result.message);
        setIngredientFeedback(result.message);
        return;
      }
      if (await refreshIngredients()) setIngredientFeedback('Ingredient deleted.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not delete ingredient.';
      setIngredientError(message);
      setIngredientFeedback(message);
    }
  };
  const approveCustomBurger = async (id: string) => { try { const r = await api.approveCustomBurger(id); if (r.ok) refreshCustomBurgers(); } catch { /* pending */ } };
  const rejectCustomBurger = async (id: string) => { try { const r = await api.rejectCustomBurger(id); if (r.ok) refreshCustomBurgers(); } catch { /* pending */ } };
  const deleteCustomBurger = async (id: string) => { try { const r = await api.deleteCustomBurger(id); if (r.ok) refreshCustomBurgers(); } catch { /* pending */ } };
  const updateOrderStatus = async (orderId: number, newStatus: string) => { try { const r = await api.updateOrderStatus(orderId, newStatus); if (r.ok) refreshOrders(); } catch { /* pending */ } };

  return (
    <div className="page">
      <h1 className="pageTitle">Admin Dashboard</h1>
      <p className="pageSubtitle">Manage products, ingredients, orders and custom burgers.</p>

      {/* Product Management */}
      <section className={`card ${styles.section}`}>
        <h2>Product Management</h2>
        <ProductForm onSuccess={refreshProducts} />
        <table className={styles.table}>
          <thead>
            <tr><th>Name</th><th>Category</th><th>Price</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {productList.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>
                  <ProductForm existing={p} onSuccess={refreshProducts} />
                  <button type="button" className={styles.actionBtn} onClick={() => deleteProduct(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Ingredient Management */}
      <section className={`card ${styles.section}`}>
        <h2>Ingredient Management</h2>
        <FeedbackToast message={ingredientFeedback} />
        <IngredientForm onSuccess={ingredientSaved} />
        <table className={styles.table}>
          <thead>
            <tr><th>Name</th><th>Type</th><th>Price</th><th>Tags</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {ingredientsLoading ? (
              <tr><td colSpan={5}>Loading ingredients…</td></tr>
            ) : ingredientError ? (
              <tr><td colSpan={5} role="alert">{ingredientError}</td></tr>
            ) : ingredientList.map(i => (
              <tr key={i.id}>
                <td>{i.name}</td>
                <td>{i.type}</td>
                <td>${i.price.toFixed(2)}</td>
                <td>{i.tags?.join(', ') ?? ''}</td>
                <td>
                  <IngredientForm existing={i} onSuccess={ingredientSaved} />
                  <button type="button" className={styles.actionBtn} onClick={() => deleteIngredient(i.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Custom Burger Management */}
      <section className={`card ${styles.section}`}>
        <h2>Custom Burgers</h2>
        <CustomBurgerForm userId={userId} onSuccess={refreshCustomBurgers} />
        <table className={styles.table}>
          <thead>
            <tr><th>Name</th><th>User</th><th>Ingredients</th><th>Price</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {customBurgers.map(cb => (
              <tr key={cb.id}>
                <td>{cb.name}</td>
                <td>{cb.userEmail}</td>
                <td>{cb.ingredients}</td>
                <td>${cb.price?.toFixed(2) ?? cb.price}</td>
                <td>{cb.status}</td>
                <td>
                  {cb.status === 'PENDING' && (
                    <>
                      <button type="button" className={styles.actionBtn} onClick={() => approveCustomBurger(cb.id)}>Approve</button>
                      <button type="button" className={styles.actionBtn} onClick={() => rejectCustomBurger(cb.id)}>Reject</button>
                    </>
                  )}
                  <button type="button" className={styles.actionBtn} onClick={() => deleteCustomBurger(cb.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Order Management */}
      <section className={`card ${styles.section}`}>
        <h2>Order Management</h2>
        <table className={styles.table}>
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Status</th><th>Total</th><th>Change Status</th></tr>
          </thead>
          <tbody>
            {orderList.map(o => (
              <tr key={o.id}>
                <td>{`ORD-${o.id}`}</td>
                <td>{o.customerEmail}</td>
                <td>{o.status}</td>
                <td>${o.total.toFixed(2)}</td>
                <td>
                  <select defaultValue={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
