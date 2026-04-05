import { useState } from 'react'
import { resolveImage } from '../../utils/helpers'

const FALLBACK = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23222"/%3E%3Ccircle cx="50" cy="50" r="20" fill="%23444"/%3E%3C/svg%3E'

export default function Img({ src, imageObj, alt = '', className = '', rounded = false }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  const resolvedSrc = imageObj ? resolveImage(imageObj) : src

  return (
    <div className={`relative overflow-hidden bg-[#1e1e1e] ${rounded ? 'rounded-full' : 'rounded-lg'} ${className}`}>
      {!loaded && <div className="skeleton absolute inset-0" />}
      <img
        src={error ? FALLBACK : (resolvedSrc || FALLBACK)}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => { setError(true); setLoaded(true) }}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
