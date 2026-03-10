import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency } from '../utils/currency'
import styles from './CartDrawer.module.css'

function CartItem({ item }) {
  const { removeItem, updateQty } = useCart()
  const subtotal = item.price * item.qty
  
  return (
    <li className={styles.item}>
      <img src={item.image || `https://picsum.photos/seed/${item._id}/80/60`} alt={item.name} className={styles.itemImg} />
      <div className={styles.itemInfo}>
        <p className={styles.itemName}>{item.name}</p>
        <p className={styles.itemCategory}>{item.category}</p>
        <div className={styles.itemDetails}>
          <p className={styles.itemPrice}>{formatCurrency(item.price)}</p>
          {item.rating && (
            <span className={styles.itemRating}>★ {item.rating}</span>
          )}
        </div>
        <div className={styles.qtyRow}>
          <button className={styles.qtyBtn} onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
          <span className={styles.qty}>{item.qty}</span>
          <button className={styles.qtyBtn} onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
          <span className={styles.subtotal}>Subtotal: {formatCurrency(subtotal)}</span>
        </div>
      </div>
      <button className={styles.removeBtn} onClick={() => removeItem(item._id)} aria-label="Remove">✕</button>
    </li>
  )
}

function CartDrawer({ isOpen, onClose }) {
  const { items, totalPrice, clearCart } = useCart()
  const { auth, isLoggedIn } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      addToast('Please log in to place an order', 'warning')
      onClose()
      navigate('/login')
      return
    }
    setPlacing(true)
    try {
      await axios.post('http://localhost:5000/api/orders', {
        items: items.map(i => ({ productId: i._id, name: i.name, price: i.price, qty: i.qty, image: i.image })),
        total: totalPrice,
      }, { headers: { Authorization: `Bearer ${auth.token}` } })
      clearCart()
      addToast('🎉 Order placed successfully!', 'success')
      onClose()
      navigate('/orders')
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to place order', 'error')
    } finally {
      setPlacing(false)
    }
  }

  return (
    <>
      <div className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`} onClick={onClose} />
      <aside className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>🛒 Cart <span className={styles.count}>({items.length})</span></h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🛍️</span>
            <p>Your cart is empty</p>
            <button className={styles.continueBtn} onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map(item => <CartItem key={item._id} item={item} />)}
            </ul>
            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalPrice}>{formatCurrency(totalPrice)}</span>
              </div>
              <button className={styles.checkoutBtn} onClick={handleCheckout} disabled={placing}>
                {placing ? 'Placing Order…' : 'Place Order'}
              </button>
              <button className={styles.clearBtn} onClick={clearCart}>Clear Cart</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
