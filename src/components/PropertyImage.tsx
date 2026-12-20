import { useState } from 'react'

type PropertyImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
  aspectRatio?: string
  attribution?: string
  badge?: string
  objectPosition?: string
}

const fallbackImage = 'https://keshavprojects.com/wp-content/uploads/2026/06/1.jpg'

export function PropertyImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  aspectRatio = '4 / 3',
  attribution,
  badge,
  objectPosition = 'center',
}: PropertyImageProps) {
  const [imageSource, setImageSource] = useState(src)
  const [fallbackUsed, setFallbackUsed] = useState(false)
  const [failed, setFailed] = useState(false)

  return <figure className={`property-image ${className}`} style={{ aspectRatio }}>
    {failed ? <div className="property-image-fallback" role="img" aria-label={`${alt} — image unavailable`}><span className="property-fallback-mark">KP</span><span>Image temporarily unavailable</span></div> : <img
      src={imageSource}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      style={{ objectPosition }}
      onError={() => {
        if (!fallbackUsed) {
          setImageSource(fallbackImage)
          setFallbackUsed(true)
        } else {
          setFailed(true)
        }
      }}
    />}
    {badge && <span className="property-image-badge">{badge}</span>}
    {attribution && <figcaption>{attribution}</figcaption>}
  </figure>
}
