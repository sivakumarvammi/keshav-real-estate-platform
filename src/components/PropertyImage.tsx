import { useState } from 'react'

type PropertyImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
  aspectRatio?: string
  width?: number
  height?: number
  attribution?: string
  badge?: string
  objectPosition?: string
}

const fallbackImage = 'https://keshavprojects.com/wp-content/uploads/2026/06/1.jpg'

function dimensionsFromAspectRatio(aspectRatio: string): { width: number; height: number } {
  const parts = aspectRatio.split('/').map(part => Number.parseFloat(part.trim()))
  if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1]) && parts[0] > 0 && parts[1] > 0) {
    const baseWidth = 1200
    return {
      width: baseWidth,
      height: Math.round((baseWidth * parts[1]) / parts[0]),
    }
  }
  return { width: 1200, height: 900 }
}

function PropertyImageInner({
  src,
  alt,
  className = '',
  loading = 'lazy',
  aspectRatio = '4 / 3',
  width,
  height,
  attribution,
  badge,
  objectPosition = 'center',
}: PropertyImageProps) {
  const [imageSource, setImageSource] = useState(src)
  const [fallbackUsed, setFallbackUsed] = useState(false)
  const [failed, setFailed] = useState(false)

  const inferred = dimensionsFromAspectRatio(aspectRatio)
  const imgWidth = width ?? inferred.width
  const imgHeight = height ?? inferred.height

  return <figure className={`property-image ${className}`} style={{ aspectRatio }}>
    {failed ? (
      <div className="property-image-fallback" role="img" aria-label={`${alt} — image unavailable`}>
        <span className="property-fallback-mark">KP</span>
        <span>Image temporarily unavailable</span>
      </div>
    ) : (
      <img
        src={imageSource}
        alt={alt}
        width={imgWidth}
        height={imgHeight}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        style={{ objectPosition }}
        onError={() => {
          if (!fallbackUsed && imageSource !== fallbackImage) {
            setImageSource(fallbackImage)
            setFallbackUsed(true)
          } else {
            setFailed(true)
          }
        }}
      />
    )}
    {badge && <span className="property-image-badge">{badge}</span>}
    {attribution && <figcaption>{attribution}</figcaption>}
  </figure>
}

export function PropertyImage(props: PropertyImageProps) {
  return <PropertyImageInner key={props.src} {...props} />
}
