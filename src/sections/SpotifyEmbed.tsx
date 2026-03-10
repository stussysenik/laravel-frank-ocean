import { useRef, useEffect, useState } from 'react'

export default function SpotifyEmbed() {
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
      <div className="bg-[#121212] rounded-lg overflow-hidden">
        {/* Spotify Header */}
        <div className="p-4 flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-white font-medium">Blonded</h3>
            <p className="text-gray-400 text-sm">Frank Ocean</p>
            <button className="text-white text-sm flex items-center gap-1 mt-1 hover:underline">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Save on Spotify
            </button>
          </div>
        </div>

        {/* Playlist Tracks */}
        <div className="px-4 pb-4">
          {[
            { title: 'Messages from the Stars', artist: 'The Rah Band', duration: '07:40' },
            { title: 'FANTAZIA', artist: 'Roy Blair', duration: '05:36', preview: true },
            { title: 'Debold', artist: 'Vegyn', duration: '02:43' },
            { title: 'Center of Gravity', artist: 'Yo La Tengo', duration: '02:42' },
            { title: 'A Palé', artist: 'ROSALÍA', duration: '02:23' },
            { title: 'Chandelier (feat. Curren$y)', artist: 'Shoreline Mafia, Curren$y', duration: '03:32' },
            { title: 'GIRL IN FLORIDA', artist: 'Kobe Jxrdan', duration: '02:11', explicit: true },
            { title: 'Planet Caravan - 2012 - Remaster', artist: 'Black Sabbath', duration: '04:29' },
          ].map((track, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 py-3 hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <span className="text-gray-500 w-6 text-right text-sm">{index + 1}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm truncate ${track.preview ? 'text-white' : 'text-gray-300'}`}>
                  {track.title}
                  {track.explicit && <span className="ml-2 text-xs bg-gray-600 px-1 rounded text-gray-300">E</span>}
                </p>
                <p className="text-xs text-gray-500 truncate">{track.artist}</p>
              </div>
              <span className="text-gray-500 text-sm">{track.duration}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Share Button */}
      <div className="flex justify-center mt-6">
        <button 
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'Blonded Playlist',
                url: window.location.href
              })
            } else {
              navigator.clipboard.writeText(window.location.href)
              alert('Link copied to clipboard!')
            }
          }}
          className="share-btn"
        >
          Share
        </button>
      </div>
    </div>
  )
}
