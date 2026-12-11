import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Product } from '../types/Product';
import type { Ingredient } from '../types/Ingredient';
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
export function AdminDashboardPage() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [ingredientList, setIngredientList] = useState<Ingredient[]>([]);
  const [orderList, setOrderList] = useState<BackendOrder[]>([]);
  const [customBurgers, setCustomBurgers] = useState<CustomBurger[]>([]);

  // Data loading on mount
  useEffect(() => {
    const ignore = () => { /* Backend not available yet. */ };
    api.getProducts().then(r => { if (r.ok) setProductList(r.data); }).catch(ignore);
    api.getIngredients().then(r => { if (r.ok) setIngredientList(r.data); }).catch(ignore);
    api.getOrders().then(r => { if (r.ok) setOrderList(r.data); }).catch(ignore);
    api.getAllCustomBurgers().then(r => { if (r.ok) setCustomBurgers(r.data); }).catch(ignore);
  }, []);

  // Helpers to refresh after mutation
  const ignore = () => { /* Backend not available yet. */ };
  const refreshProducts = () => api.getProducts().then(r => { if (r.ok) setProductList(r.data); }).catch(ignore);
  const refreshIngredients = () => api.getIngredients().then(r => { if (r.ok) setIngredientList(r.data); }).catch(ignore);
  const refreshOrders = () => api.getOrders().then(r => { if (r.ok) setOrderList(r.data); }).catch(ignore);
  const refreshCustomBurgers = () => api.getAllCustomBurgers().then(r => { if (r.ok) setCustomBurgers(r.data); }).catch(ignore);

  // Admin CRUD actions
  const deleteProduct = async (id: string) => { try { const r = await api.deleteProduct(id); if (r.ok) refreshProducts(); } catch { /* pending */ } };
  const deleteIngredient = async (id: string) => { try { const r = await api.deleteIngredient(id); if (r.ok) refreshIngredients(); } catch { /* pending */ } };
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
        <IngredientForm onSuccess={refreshIngredients} />
        <table className={styles.table}>
          <thead>
            <tr><th>Name</th><th>Type</th><th>Price</th><th>Tags</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {ingredientList.map(i => (
              <tr key={i.id}>
                <td>{i.name}</td>
                <td>{i.type}</td>
                <td>${i.price.toFixed(2)}</td>
                <td>{i.tags?.join(', ') ?? ''}</td>
                <td>
                  <IngredientForm existing={i} onSuccess={refreshIngredients} />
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
        <CustomBurgerForm onSuccess={refreshCustomBurgers} />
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
