import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Product } from '../types/Product';
import type { Ingredient } from '../types/Ingredient';
import { FeedbackToast } from '../components/FeedbackToast';
import type { ApiResult, BackendOrder, CustomBurger } from '../services/api';
import styles from './AdminDashboardPage.module.css';
import { ProductForm } from '../components/ProductForm';
import { IngredientForm } from '../components/IngredientForm';

export function AdminDashboardPage() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [ingredientList, setIngredientList] = useState<Ingredient[]>([]);
  const [orderList, setOrderList] = useState<BackendOrder[]>([]);
  const [customBurgers, setCustomBurgers] = useState<CustomBurger[]>([]);
  const [ingredientsLoading, setIngredientsLoading] = useState(true);
  const [ingredientError, setIngredientError] = useState<string | null>(null);
  const [ingredientFeedback, setIngredientFeedback] = useState<string | null>(null);
  const [adminError, setAdminError] = useState<string | null>(null);

  const reportFailure = <T,>(
    result: ApiResult<T>,
  ): result is Extract<ApiResult<T>, { ok: true }> => {
    if (!result.ok) setAdminError(result.message);
    return result.ok;
  };

  const reportRequestError = (error: unknown) => {
    setAdminError(error instanceof Error ? error.message : 'The request could not be completed.');
  };

  // Data loading on mount
  useEffect(() => {
    let active = true;
    api.getProducts().then(r => {
      if (!active) return;
      if (reportFailure(r)) setProductList(r.data);
    }).catch(reportRequestError);
    api.getIngredients().then(result => {
      if (!active) return;
      if (result.ok) {
        setIngredientList(result.data);
        setIngredientError(null);
      } else {
        setIngredientError(result.message);
        setAdminError(result.message);
      }
    }).catch(error => {
      if (active) {
        setIngredientError(error instanceof Error ? error.message : 'Could not load ingredients.');
        reportRequestError(error);
      }
    }).finally(() => {
      if (active) setIngredientsLoading(false);
    });
    api.getOrders().then(r => {
      if (!active) return;
      if (reportFailure(r)) setOrderList(r.data);
    }).catch(reportRequestError);
    api.getAllCustomBurgers().then(r => {
      if (!active) return;
      if (reportFailure(r)) setCustomBurgers(r.data);
    }).catch(reportRequestError);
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
  const refreshProducts = async () => {
    try {
      const result = await api.getProducts();
      if (reportFailure(result)) setProductList(result.data);
    } catch (error) {
      reportRequestError(error);
    }
  };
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
  const refreshOrders = async () => {
    try {
      const result = await api.getOrders();
      if (reportFailure(result)) setOrderList(result.data);
    } catch (error) {
      reportRequestError(error);
    }
  };
  const refreshCustomBurgers = async () => {
    try {
      const result = await api.getAllCustomBurgers();
      if (reportFailure(result)) setCustomBurgers(result.data);
    } catch (error) {
      reportRequestError(error);
    }
  };

  // Admin CRUD actions
  const deleteProduct = async (id: string) => {
    try {
      const result = await api.deleteProduct(id);
      if (reportFailure(result)) await refreshProducts();
    } catch (error) {
      reportRequestError(error);
    }
  };
  const deleteIngredient = async (id: string) => {
    try {
      const result = await api.deleteIngredient(id);
      if (!result.ok) {
        setAdminError(result.message);
        setIngredientError(result.message);
        setIngredientFeedback(result.message);
        return;
      }
      if (await refreshIngredients()) setIngredientFeedback('Ingredient deleted.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not delete ingredient.';
      setAdminError(message);
      setIngredientError(message);
      setIngredientFeedback(message);
    }
  };
  const approveCustomBurger = async (id: string) => {
    try {
      const result = await api.approveCustomBurger(id);
      if (reportFailure(result)) await refreshCustomBurgers();
    } catch (error) {
      reportRequestError(error);
    }
  };
  const rejectCustomBurger = async (id: string) => {
    try {
      const result = await api.rejectCustomBurger(id);
      if (reportFailure(result)) await refreshCustomBurgers();
    } catch (error) {
      reportRequestError(error);
    }
  };
  const deleteCustomBurger = async (id: string) => {
    try {
      const result = await api.deleteCustomBurger(id);
      if (reportFailure(result)) await refreshCustomBurgers();
    } catch (error) {
      reportRequestError(error);
    }
  };
  const updateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      const result = await api.updateOrderStatus(orderId, newStatus);
      if (reportFailure(result)) await refreshOrders();
    } catch (error) {
      reportRequestError(error);
    }
  };

  return (
    <div className="page">
      <h1 className="pageTitle">Admin Dashboard</h1>
      <p className="pageSubtitle">Manage products, ingredients, orders and custom burgers.</p>
      {adminError && <p role="alert">{adminError}</p>}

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
                    <option value="PENDING">Pending</option>
                    <option value="PREPARING">Preparing</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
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
