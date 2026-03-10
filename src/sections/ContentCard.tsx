import { useRef, useEffect, useState } from 'react'

interface ContentCardProps {
  id?: string
  image: string
  caption?: string
  className?: string
}

export default function ContentCard({
  id,
  image,
  caption,
  className = ''
}: ContentCardProps) {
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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        url: window.location.href + (id ? '#' + id : '')
      })
    } else {
      navigator.clipboard.writeText(window.location.href + (id ? '#' + id : ''))
      alert('Link copied to clipboard!')
    }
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
      <div className="relative">
        <img 
          src={image} 
          alt={caption || 'Content'}
          className="w-full h-auto object-contain image-hover"
          loading="lazy"
        />
      </div>

      {caption && (
        <p className="text-center text-sm mt-4 text-gray-700">
          {caption}
        </p>
      )}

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
