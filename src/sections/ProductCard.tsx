import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ProductCardProps {
  id: string
  title: string
  subtitle: string
  description?: string
  note?: string
  price?: string
  taxInfo?: string
  backInStock?: boolean
  images: string[]
  hasPurchase: boolean
  className?: string
}

export default function ProductCard({
  id,
  title,
  subtitle,
  description,
  note,
  price,
  taxInfo,
  backInStock = false,
  images,
  hasPurchase,
  className = ''
}: ProductCardProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        url: window.location.href + '#' + id
      })
    } else {
      navigator.clipboard.writeText(window.location.href + '#' + id)
      alert('Link copied to clipboard!')
    }
  }

  const handlePurchase = () => {
    alert('Added to cart!')
  }

  return (
    <div 
      ref={cardRef}
      id={id}
      className={`py-8 px-4 max-w-[600px] mx-auto ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* Image Carousel */}
      <div className="relative mb-8">
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {images.map((image, index) => (
              <div 
                key={index} 
                className="w-full flex-shrink-0 flex items-center justify-center"
              >
                <img 
                  src={image} 
                  alt={`${title} - Image ${index + 1}`}
                  className="max-w-full h-auto object-contain max-h-[400px]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="carousel-arrow absolute left-2 top-1/2 -translate-y-1/2"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="carousel-arrow absolute right-2 top-1/2 -translate-y-1/2"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Slide Indicators */}
        {images.length > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  currentSlide === index ? 'bg-black w-4' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="text-center">
        <h2 className="product-title">{title}</h2>
        <p className="product-subtitle">{subtitle}</p>
        
        {description && (
          <p 
            className="text-sm text-center text-gray-600 mt-2"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
        
        {note && (
          <p className="text-sm text-center italic text-gray-500 mt-4">
            {note}
          </p>
        )}

        {backInStock && (
          <p className="back-in-stock">BACK IN STOCK SOON</p>
        )}

        {price && (
          <>
            <p className="price-display">{price}</p>
            {taxInfo && (
              <p className="text-xs text-center text-gray-500 mt-1">{taxInfo}</p>
            )}
          </>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button 
            onClick={handleShare}
            className="share-btn"
          >
            Share
          </button>
          {hasPurchase && (
            <button 
              onClick={handlePurchase}
              className="purchase-btn"
            >
              Purchase
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
