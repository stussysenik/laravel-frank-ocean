import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const countries = [
  'Czechia (CZK Kč)',
  'United States (USD $)',
  'United Kingdom (GBP £)',
  'Germany (EUR €)',
  'France (EUR €)',
  'Japan (JPY ¥)',
  'Canada (CAD $)',
  'Australia (AUD $)'
]

export default function Footer() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  return (
    <footer className="py-12 px-4 max-w-[600px] mx-auto">
      {/* Links */}
      <div className="flex justify-center gap-8 mb-6">
        <a 
          href="#privacy" 
          className="footer-link"
          onClick={(e) => {
            e.preventDefault()
            alert('Privacy policy coming soon')
          }}
        >
          PRIVACY
        </a>
        <a 
          href="#terms" 
          className="footer-link"
          onClick={(e) => {
            e.preventDefault()
            alert('Terms coming soon')
          }}
        >
          TERMS
        </a>
        <a 
          href="#help" 
          className="footer-link"
          onClick={(e) => {
            e.preventDefault()
            alert('Help center coming soon')
          }}
        >
          HELP
        </a>
      </div>

      {/* Country Selector */}
      <div className="flex justify-center">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="country-selector"
            aria-expanded={isDropdownOpen}
            aria-haspopup="listbox"
          >
            {selectedCountry}
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isDropdownOpen && (
            <div 
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white border border-black shadow-lg max-h-60 overflow-auto z-50 min-w-[200px]"
              role="listbox"
            >
              {countries.map((country) => (
                <button
                  key={country}
                  onClick={() => {
                    setSelectedCountry(country)
                    setIsDropdownOpen(false)
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors ${
                    selectedCountry === country ? 'bg-gray-100' : ''
                  }`}
                  role="option"
                  aria-selected={selectedCountry === country}
                >
                  {country}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </footer>
  )
}
