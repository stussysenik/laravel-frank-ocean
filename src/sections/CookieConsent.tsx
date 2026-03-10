import { useState } from 'react'

interface CookieConsentProps {
  onAccept: () => void
}

export default function CookieConsent({ onAccept }: CookieConsentProps) {
  const [showPreferences, setShowPreferences] = useState(false)

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    onAccept()
  }

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined')
    onAccept()
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Modal */}
      <div className="relative bg-white max-w-md w-full p-6 shadow-xl">
        <h3 className="text-lg font-medium mb-4">Cookie consent</h3>
        
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          We and our partners, including Shopify, use cookies and other technologies to 
          personalize your experience, show you ads, and perform analytics, and we will 
          not use cookies or other technologies for these purposes unless you accept them. 
          Learn more in our{' '}
          <a href="#privacy" className="underline hover:no-underline" onClick={(e) => {
            e.preventDefault()
            alert('Privacy Policy coming soon')
          }}>
            Privacy Policy
          </a>
        </p>

        <div className="space-y-3">
          <button
            onClick={handleAccept}
            className="w-full border border-black py-3 text-sm tracking-wide transition-all duration-200 hover:bg-black hover:text-white"
          >
            Accept
          </button>
          
          <button
            onClick={handleDecline}
            className="w-full border border-black py-3 text-sm tracking-wide transition-all duration-200 hover:bg-black hover:text-white"
          >
            Decline
          </button>
          
          <button
            onClick={() => setShowPreferences(!showPreferences)}
            className="w-full py-3 text-sm tracking-wide underline hover:no-underline"
          >
            Manage preferences
          </button>
        </div>

        {showPreferences && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Necessary</span>
                <span className="text-xs text-gray-500">Always active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Analytics</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Marketing</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
