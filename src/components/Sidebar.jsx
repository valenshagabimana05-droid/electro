import { Link, useLocation } from 'react-router-dom'
import { CATEGORIES } from '../data/products'
import styles from './Sidebar.module.css'

function Sidebar() {
  const location = useLocation()

  const categoryItems = CATEGORIES.filter(c => c !== 'All').map(cat => ({
    to: `/?category=${encodeURIComponent(cat)}`,
    icon: getCategoryIcon(cat),
    label: cat,
  }))

  function getCategoryIcon(cat) {
    const icons = {
      'Computers': '💻',
      'Smartphones': '📱',
      'Audio': '🎧',
      'Wearables': '⌚',
      'Accessories': '🔌',
      'Gaming': '🎮',
      'Cameras': '📷',
      'Tablets': '📱',
    }
    return icons[cat] || '📦'
  }

  return (
    <aside className={styles.sidebar}>
      {/* Brand Header */}
      <div className={styles.sidebarHeader}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandIcon}>⚡</span>
          <span className={styles.brandText}>V45 Tech</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {/* Quick Links */}
        <div className={styles.navSection}>
          <h3 className={styles.navTitle}>Quick Links</h3>
          <Link to="/" className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}>
            <span className={styles.navIcon}>🏠</span>
            <span>Home</span>
          </Link>
          <Link to="/login" className={`${styles.navLink} ${location.pathname === '/login' ? styles.active : ''}`}>
            <span className={styles.navIcon}>🔑</span>
            <span>Login</span>
          </Link>
          <Link to="/register" className={`${styles.navLink} ${location.pathname === '/register' ? styles.active : ''}`}>
            <span className={styles.navIcon}>📝</span>
            <span>Register</span>
          </Link>
        </div>

        {/* Categories */}
        <div className={styles.navSection}>
          <h3 className={styles.navTitle}>
            Categories
            <span className={styles.badge}>{categoryItems.length}</span>
          </h3>
          <div className={styles.categoryList}>
            {categoryItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={styles.categoryItem}
              >
                <span className={styles.categoryIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Account */}
        <div className={styles.navSection}>
          <h3 className={styles.navTitle}>My Account</h3>
          <Link to="/orders" className={styles.navLink}>
            <span className={styles.navIcon}>📦</span>
            <span>My Orders</span>
          </Link>
          <Link to="/admin" className={styles.navLink}>
            <span className={styles.navIcon}>⚙️</span>
            <span>Admin Panel</span>
          </Link>
        </div>

        {/* Support */}
        <div className={styles.navSection}>
          <h3 className={styles.navTitle}>Support</h3>
          <a href="tel:+250799999999" className={styles.navLink}>
            <span className={styles.navIcon}>📞</span>
            <span>079 999 9999</span>
          </a>
          <a href="mailto:valensehagabimana05@gmail.com" className={styles.navLink}>
            <span className={styles.navIcon}>✉️</span>
            <span>Email Us</span>
          </a>
          <a href="https://wa.me/250799999999" target="_blank" rel="noopener noreferrer" className={styles.navLink}>
            <span className={styles.navIcon}>💬</span>
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>

      {/* Footer */}
      <div className={styles.sidebarFooter}>
        <div className={styles.promoCard}>
          <span className={styles.promoIcon}>🎁</span>
          <div className={styles.promoContent}>
            <span className={styles.promoTitle}>Special Offer</span>
            <span className={styles.promoText}>Get 10% off!</span>
          </div>
        </div>
        <p className={styles.copyright}>© 2026 V45 Tech</p>
      </div>
    </aside>
  )
}

export default Sidebar
