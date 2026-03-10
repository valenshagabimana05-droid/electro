import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { CATEGORIES } from '../data/products'
import { formatCurrency } from '../utils/currency'
import styles from './Admin.module.css'

const API = 'http://localhost:5000/api'
const CATS = CATEGORIES.filter(c => c !== 'All')

function AdminProductRow({ product, token, onDeleted }) {
  const { addToast } = useToast()
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${product.name}"?`)) return
    setDeleting(true)
    try {
      await axios.delete(`${API}/products/${product._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      addToast(`"${product.name}" deleted`, 'success')
      onDeleted(product._id)
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to delete', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <tr className={styles.row}>
      <td className={styles.tdImg}>
        {product.image
          ? <img src={product.image} alt={product.name} className={styles.thumb} />
          : <div className={styles.noImg}>📦</div>
        }
      </td>
      <td className={styles.td}>{product.name}</td>
      <td className={styles.td}>{product.category || '—'}</td>
      <td className={styles.td}><strong>{formatCurrency(product.price)}</strong></td>
      <td className={styles.td}>
        <button
          className={styles.deleteBtn}
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? '…' : 'Delete'}
        </button>
      </td>
    </tr>
  )
}

function Admin() {
  const { auth, isLoggedIn } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)

  const [form, setForm] = useState({ name: '', price: '', category: CATS[0], image: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isLoggedIn) { navigate('/login'); return }
    axios.get(`${API}/products`)
      .then(res => setProducts(res.data))
      .catch(() => addToast('Failed to load products', 'error'))
      .finally(() => setLoading(false))
  }, [isLoggedIn, navigate])

  const handleAdd = async () => {
    if (!form.name || !form.price) {
      addToast('Name and price are required', 'warning')
      return
    }
    setSaving(true)
    try {
      const res = await axios.post(`${API}/products/add`, form, {
        headers: { Authorization: `Bearer ${auth.token}` }
      })
      setProducts(prev => [res.data.product, ...prev])
      setForm({ name: '', price: '', category: CATS[0], image: '' })
      addToast(`"${res.data.product.name}" added! 🎉`, 'success')
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to add product', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleted = (id) => setProducts(prev => prev.filter(p => p._id !== id))

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>Admin Panel</h1>
            <p className={styles.pageSub}>Manage your product catalogue</p>
          </div>
          <span className={styles.badge}>{products.length} Products</span>
        </div>

        {/* Add Product Form */}
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>➕ Add New Product</h2>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label className={styles.label}>Product Name *</label>
              <input className={styles.input} placeholder="e.g. iPhone 16 Pro"
                value={form.name} onChange={set('name')} />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Price ($) *</label>
              <input className={styles.input} type="number" placeholder="e.g. 999"
                value={form.price} onChange={set('price')} />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Category</label>
              <select className={styles.select} value={form.category} onChange={set('category')}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Image URL</label>
              <input className={styles.input} placeholder="https://…"
                value={form.image} onChange={set('image')} />
            </div>
          </div>
          {form.image && (
            <div className={styles.previewWrap}>
              <img src={form.image} alt="preview" className={styles.preview} />
            </div>
          )}
          <button className={styles.addBtn} onClick={handleAdd} disabled={saving}>
            {saving ? 'Adding…' : 'Add Product'}
          </button>
        </section>

        {/* Product Table */}
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>📦 All Products</h2>
          {loading ? (
            <div className={styles.loading}><span className={styles.spinner} /> Loading…</div>
          ) : products.length === 0 ? (
            <p className={styles.empty}>No products yet. Add one above!</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>Image</th>
                    <th className={styles.th}>Name</th>
                    <th className={styles.th}>Category</th>
                    <th className={styles.th}>Price</th>
                    <th className={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <AdminProductRow
                      key={p._id}
                      product={p}
                      token={auth?.token}
                      onDeleted={handleDeleted}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Admin
