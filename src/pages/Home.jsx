import { useEffect, useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductCard from '../components/ProductCard'
import Slideshow from '../components/Slideshow'
import styles from './Home.module.css'

const STATS = [
  { value: '10K+', label: 'Products' },
  { value: '4.9★', label: 'Avg Rating' },
  { value: 'Free', label: 'Returns' },
  { value: '24/7', label: 'Support' },
]

function Hero({ onShopNow }) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <p className={styles.heroEyebrow}>⚡ Spring Collection 2026</p>
        <h1 className={styles.heroTitle}>
          Next-Gen Tech,<br />
          <span className={styles.heroAccent}>Delivered Fast.</span>
        </h1>
        <p className={styles.heroSub}>
          Explore the latest laptops, smartphones, audio gear and more — all in one place.
        </p>
        <div className={styles.heroActions}>
          <button className={styles.heroCta} onClick={onShopNow}>Shop Now</button>
          <a href="#products" className={styles.heroSecondary}>View Deals →</a>
        </div>
        <div className={styles.stats}>
          {STATS.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.heroImages}>
        <div className={styles.heroImgGrid}>
          <img className={`${styles.heroImg} ${styles.heroImgLg}`}
            src="https://images.pexels.com/photos/8346914/pexels-photo-8346914.jpeg?auto=compress&cs=tinysrgb&w=500"
            alt="Featured laptop" />
          <img className={styles.heroImg}
            src="https://images.pexels.com/photos/14979020/pexels-photo-14979020.jpeg?auto=compress&cs=tinysrgb&w=300"
            alt="Featured smartphone" />
          <img className={styles.heroImg}
            src="https://pixabay.com/get/gf676a5a2af1ec83a6330848d48e11e222fdcfaf2ec673ccbb4d267acd5ccea9c0810cbc1e5df143171a12f892132cbde.jpg"
            alt="Featured headphones" />
        </div>
      </div>
    </section>
  )
}

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') || ''
  const categoryParam = searchParams.get('category') || ''

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data.length ? res.data : PRODUCTS))
      .catch(() => setProducts(PRODUCTS))
      .finally(() => setLoading(false))
  }, [])

  // Handle category from URL params (from slideshow)
  useEffect(() => {
    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      setActiveCategory(categoryParam)
      setTimeout(() => {
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [categoryParam])

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory
      const matchQ   = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchCat && matchQ
    })
  }, [products, activeCategory, searchQuery])

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleCategoryFromSlideshow = (category) => {
    setActiveCategory(category)
    scrollToProducts()
  }

  return (
    <main className={styles.page}>
      <Slideshow onShopCategory={handleCategoryFromSlideshow} />
      <Hero onShopNow={scrollToProducts} />

      <section id="products" className={styles.productsSection}>
        {/* Filters */}
        <div className={styles.filtersRow}>
          <div className={styles.categories}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`${styles.catBtn} ${activeCategory === cat ? styles.catActive : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className={styles.resultCount}>
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            {searchQuery && <span> for &quot;{searchQuery}&quot;</span>}
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div className={styles.loading}>
            <span className={styles.spinner} />
            Loading products…
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.noResults}>
            <span>🔍</span>
            <p>No products found</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>
    </main>
  )
}

export default Home
