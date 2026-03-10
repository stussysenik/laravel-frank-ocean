import { useEffect } from 'react'
import { X } from 'lucide-react'

interface NavigationMenuProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { label: 'ALL', href: '#' },
  { label: 'PHOTO', href: '#photo' },
  { label: 'VIDEO', href: '#video' },
  { label: 'AUDIO', href: '#audio' }
]

export default function NavigationMenu({ isOpen, onClose }: NavigationMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleNavClick = (href: string) => {
    onClose()
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[80]">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 modal-fade-in"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div 
        className="absolute top-0 left-0 bottom-0 w-80 max-w-[80vw] bg-white modal-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 hover:opacity-60 transition-opacity"
          aria-label="Close navigation menu"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Navigation Items */}
        <nav className="pt-20 px-6">
          <ul className="space-y-0">
            {navItems.map((item, index) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  className="block py-4 text-lg tracking-wide border-b border-gray-200 hover:bg-gray-50 transition-colors -mx-6 px-6"
                  style={{
                    animationDelay: `${index * 0.05}s`
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Login Button */}
        <div className="absolute bottom-8 left-6 right-6">
          <button
            onClick={() => {
              alert('Login coming soon')
              onClose()
            }}
            className="flex items-center gap-3 text-sm tracking-wide hover:opacity-60 transition-opacity"
          >
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Log in
          </button>
        </div>
      </div>
    </div>
  )
}
