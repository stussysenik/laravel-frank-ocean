import { useRef, useEffect, useState } from 'react'

export default function HeroVideo() {
  const videoRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const handleScroll = () => {
      if (!videoRef.current) return
      
      const scrollY = window.scrollY
      const maxScroll = 300
      const newScale = Math.max(0.95, 1 - (scrollY / maxScroll) * 0.05)
      setScale(newScale)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div 
      ref={videoRef}
      className="w-full overflow-hidden"
      style={{ 
        transform: `scale(${scale})`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      <div className="relative w-full aspect-video bg-black">
        <img 
          src="/images/hero-interview.jpg" 
          alt="Frank Ocean interview"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10" />
      </div>
    </div>
  )
}
