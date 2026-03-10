import { useState, useEffect } from 'react'

interface HeaderProps {
  onSubscribeClick: () => void
  onNavClick: () => void
  cartCount: number
}

export default function Header({ onSubscribeClick, onNavClick, cartCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Show/hide based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      
      // Add background when scrolled
      setIsScrolled(currentScrollY > 50)
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm' : 'bg-white'
      } ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      {/* Left side - Subscribe + Hamburger */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onSubscribeClick}
          className="text-sm tracking-wider uppercase font-normal hover:opacity-60 transition-opacity"
          aria-label="Subscribe to mailing list"
        >
          SUBSCRIBE
        </button>
        <button 
          onClick={onNavClick}
          className="flex flex-col gap-1 p-2 -ml-2"
          aria-label="Open navigation menu"
          aria-expanded={false}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>

      {/* Right side - Cart */}
      <button 
        className="text-sm tracking-wider uppercase font-normal hover:opacity-60 transition-opacity flex items-center gap-2"
        aria-label={`Shopping cart with ${cartCount} items`}
      >
        CART
        {cartCount > 0 && (
          <span className="flex items-center justify-center w-5 h-5 bg-black text-white text-xs rounded-full">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  )
}
