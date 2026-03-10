import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/currency'
import styles from './ProductCard.module.css'

const BADGE_STYLE = {
  'New':         { bg: '#22C55E20', color: '#22C55E', border: '#22C55E40' },
  'Sale':        { bg: '#EF444420', color: '#EF4444', border: '#EF444440' },
  'Best Seller': { bg: '#F59E0B20', color: '#F59E0B', border: '#F59E0B40' },
}

function Stars({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {[1,2,3,4,5].map(n => (
        <span key={n} className={n <= Math.round(rating) ? styles.starFull : styles.starEmpty}>★</span>
      ))}
    </span>
  )
}

function ProductCard({ product }) {
  const { addItem } = useCart()
  const badge = BADGE_STYLE[product.badge]

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={product.image}
          alt={`${product.name} — ${product.attribution || ''}`}
          className={styles.image}
          loading="lazy"
        />
        {product.badge && (
          <span
            className={styles.badge}
            style={{ background: badge.bg, color: badge.color, borderColor: badge.border }}
          >
            {product.badge}
          </span>
        )}
        <span className={styles.category}>{product.category}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.ratingRow}>
          <Stars rating={product.rating} />
          <span className={styles.ratingNum}>{product.rating}</span>
          <span className={styles.reviews}>({product.reviews})</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
          {product.oldPrice && (
            <span className={styles.oldPrice}>{formatCurrency(product.oldPrice)}</span>
          )}
        </div>

        <button
          className={styles.addBtn}
          onClick={() => addItem(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
