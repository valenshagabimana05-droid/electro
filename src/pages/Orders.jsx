import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency } from '../utils/currency'
import styles from './Orders.module.css'

const STATUS_COLOR = {
  pending:    { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B',  border: 'rgba(245,158,11,0.3)' },
  processing: { bg: 'rgba(74,147,235,0.12)', color: '#4A93EB',  border: 'rgba(74,147,235,0.3)' },
  shipped:    { bg: 'rgba(139,92,246,0.12)', color: '#8B5CF6',  border: 'rgba(139,92,246,0.3)' },
  delivered:  { bg: 'rgba(34,197,94,0.12)',  color: '#22C55E',  border: 'rgba(34,197,94,0.3)'  },
  cancelled:  { bg: 'rgba(239,68,68,0.12)',  color: '#EF4444',  border: 'rgba(239,68,68,0.3)'  },
}

function StatusBadge({ status }) {
  const style = STATUS_COLOR[status] || STATUS_COLOR.pending
  return (
    <span className={styles.statusBadge} style={{ background: style.bg, color: style.color, borderColor: style.border }}>
      {status}
    </span>
  )
}

function OrderCard({ order }) {
  const date = new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  return (
    <article className={styles.orderCard}>
      <div className={styles.orderHeader}>
        <div>
          <p className={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</p>
          <p className={styles.orderDate}>{date}</p>
        </div>
        <div className={styles.orderRight}>
          <StatusBadge status={order.status} />
          <span className={styles.orderTotal}>{formatCurrency(order.total)}</span>
        </div>
      </div>
      <div className={styles.orderItems}>
        {order.items.map((item, i) => (
          <div key={i} className={styles.orderItem}>
            {item.image && <img src={item.image} alt={item.name} className={styles.itemThumb} />}
            <div className={styles.itemInfo}>
              <p className={styles.itemName}>{item.name}</p>
              <p className={styles.itemMeta}>Qty: {item.qty} · {formatCurrency(item.price)}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

function Orders() {
  const { auth, isLoggedIn } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isLoggedIn) { navigate('/login'); return }
    axios.get('http://localhost:5000/api/orders/mine', {
      headers: { Authorization: `Bearer ${auth.token}` }
    })
      .then(res => setOrders(res.data))
      .catch(() => addToast('Failed to load orders', 'error'))
      .finally(() => setLoading(false))
  }, [isLoggedIn, navigate])

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Orders</h1>
          <Link to="/" className={styles.shopLink}>← Continue Shopping</Link>
        </div>

        {loading ? (
          <div className={styles.loading}><span className={styles.spinner} /> Loading orders…</div>
        ) : orders.length === 0 ? (
          <div className={styles.empty}>
            <span>📦</span>
            <p>No orders yet</p>
            <Link to="/" className={styles.emptyLink}>Start Shopping</Link>
          </div>
        ) : (
          <div className={styles.list}>
            {orders.map(o => <OrderCard key={o._id} order={o} />)}
          </div>
        )}
      </div>
    </main>
  )
}

export default Orders
