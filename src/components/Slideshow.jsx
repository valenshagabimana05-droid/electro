import { useState, useEffect } from 'react'
import { SLIDESHOW_IMAGES } from '../data/products'
import styles from './Slideshow.module.css'

function Slideshow({ onShopCategory }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === SLIDESHOW_IMAGES.length - 1 ? 0 : prevIndex + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? SLIDESHOW_IMAGES.length - 1 : prevIndex - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === SLIDESHOW_IMAGES.length - 1 ? 0 : prevIndex + 1
    )
  }

  const handleShopCategory = (category) => {
    if (onShopCategory) {
      onShopCategory(category)
    }
  }

  return (
    <section 
      className={styles.slideshow}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.slideContainer}>
        {SLIDESHOW_IMAGES.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${index === currentIndex ? styles.active : ''}`}
          >
            <img 
              src={slide.image} 
              alt={slide.title}
              className={styles.slideImage}
            />
            <div className={styles.slideOverlay}></div>
            <div className={styles.slideContent}>
              <span className={styles.slideCategory}>{slide.category}</span>
              <h2 className={styles.slideTitle}>{slide.title}</h2>
              <p className={styles.slideSubtitle}>{slide.subtitle}</p>
              <div className={styles.slideActions}>
                <button 
                  className={styles.slideButtonPrimary}
                  onClick={() => handleShopCategory(slide.category)}
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        className={`${styles.navButton} ${styles.prevButton}`}
        onClick={goToPrevious}
        aria-label="Previous slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button 
        className={`${styles.navButton} ${styles.nextButton}`}
        onClick={goToNext}
        aria-label="Next slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className={styles.dotsContainer}>
        {SLIDESHOW_IMAGES.map((slide, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to ${slide.title}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className={styles.slideCounter}>
        <span className={styles.currentSlide}>{currentIndex + 1}</span>
        <span className={styles.slideSeparator}>/</span>
        <span className={styles.totalSlides}>{SLIDESHOW_IMAGES.length}</span>
      </div>
    </section>
  )
}

export default Slideshow
