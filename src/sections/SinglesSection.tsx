import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Single {
  id: string
  title: string
  image: string
}

const singles: Single[] = [
  {
    id: 'cayendo',
    title: 'CAYENDO',
    image: '/images/cayendo-label.jpg'
  },
  {
    id: 'dear-april',
    title: 'DEAR APRIL',
    image: '/images/dear-april-label.jpg'
  }
]

export default function SinglesSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % singles.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + singles.length) % singles.length)
  }

  const handleShare = () => {
    const single = singles[currentSlide]
    if (navigator.share) {
      navigator.share({
        title: single.title,
        url: window.location.href + '#' + single.id
      })
    } else {
      navigator.clipboard.writeText(window.location.href + '#' + single.id)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div 
      ref={sectionRef}
      className="py-8 px-4 max-w-[600px] mx-auto"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* Singles Carousel */}
      <div className="relative">
        <div className="overflow-hidden bg-black py-12">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {singles.map((single) => (
              <div 
                key={single.id}
                className="w-full flex-shrink-0 flex flex-col items-center justify-center"
              >
                <div className="w-64 h-64 rounded-full overflow-hidden bg-white flex items-center justify-center">
                  <img 
                    src={single.image} 
                    alt={single.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="carousel-arrow absolute left-2 top-1/2 -translate-y-1/2"
          aria-label="Previous single"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="carousel-arrow absolute right-2 top-1/2 -translate-y-1/2"
          aria-label="Next single"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Share Button */}
      <div className="flex justify-center mt-6">
        <button 
          onClick={handleShare}
          className="share-btn"
        >
          Share
        </button>
      </div>
    </div>
  )
}
