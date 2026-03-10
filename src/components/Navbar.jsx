import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { CATEGORIES } from '../data/products'
import styles from './Navbar.module.css'

function Navbar({ onCartOpen, onSidebarOpen }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { totalCount } = useCart()
  const { auth, logout, isLoggedIn } = useAuth()
  const { addToast } = useToast()
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/?q=${encodeURIComponent(search.trim())}`)
  }

  const handleLogout = () => {
    logout()
    addToast('Logged out successfully', 'info')
    navigate('/')
    setMenuOpen(false)
  }

  const initials = auth?.user?.name
    ? auth.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <button className={styles.menuBtn} onClick={onSidebarOpen} aria-label="Open menu">
          ☰
        </button>

        <Link to="/" className={styles.brand}>
          <span className={styles.brandIcon}>⚡</span>
          V45 Tech
        </Link>

        <form className={styles.searchForm} onSubmit={handleSearch}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </form>

        <ul className={styles.links}>
          <li>
            <button className={styles.cartBtn} onClick={onCartOpen} aria-label="Open cart">
              🛒
              {totalCount > 0 && <span className={styles.cartBadge}>{totalCount}</span>}
            </button>
          </li>

          <li>
            <Link to="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
              Home
            </Link>
          </li>
          
          {/* Categories Dropdown */}
          <li 
            className={styles.dropdownLi}
            onMouseEnter={() => setCategoryOpen(true)}
            onMouseLeave={() => setCategoryOpen(false)}
          >
            <button className={`${styles.link} ${styles.dropdownTrigger}`}>
              Categories ▾
            </button>
            {categoryOpen && (
              <div className={styles.categoryDropdown}>
                {CATEGORIES.filter(c => c !== 'All').map(cat => (
                  <Link 
                    key={cat} 
                    to={`/?category=${encodeURIComponent(cat)}`}
                    className={styles.categoryLink}
                    onClick={() => setCategoryOpen(false)}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li>
            <Link to="/?category=Computers" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
              Computers
            </Link>
          </li>
          <li>
            <Link to="/?category=Smartphones" className={`${styles.link}`}>
              Smartphones
            </Link>
          </li>
          <li>
            <Link to="/?category=Audio" className={`${styles.link}`}>
              Audio
            </Link>
          </li>
          <li>
            <Link to="/?category=Gaming" className={`${styles.link}`}>
              Gaming
            </Link>
          </li>

          {isLoggedIn ? (
            <>
              <li>
                <Link to="/orders" className={`${styles.link} ${pathname === '/orders' ? styles.active : ''}`}>
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/admin" className={`${styles.link} ${pathname === '/admin' ? styles.active : ''}`}>
                  Admin
                </Link>
              </li>
              <li className={styles.userMenu}>
                <button className={styles.avatar} onClick={() => setMenuOpen(o => !o)}>
                  {initials}
                </button>
                {menuOpen && (
                  <div className={styles.dropdown}>
                    <p className={styles.dropdownName}>{auth.user.name}</p>
                    <p className={styles.dropdownEmail}>{auth.user.email}</p>
                    <hr className={styles.dropdownDivider} />
                    <button className={styles.dropdownItem} onClick={handleLogout}>
                      🚪 Logout
                    </button>
                  </div>
                )}
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className={`${styles.link} ${pathname === '/login' ? styles.active : ''}`}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className={styles.registerBtn}>
                  Register
                </Link>
              </li>
            </>
          )}

          <li>
            <button className={styles.cartBtn} onClick={onCartOpen} aria-label="Open cart">
              🛒
              {totalCount > 0 && <span className={styles.cartBadge}>{totalCount}</span>}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
