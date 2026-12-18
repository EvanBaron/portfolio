type SceneBackgroundProps = {
  src: string
  alt?: string
  className?: string
  eager?: boolean
}

export default function SceneBackground({
  src,
  alt = '',
  className = '',
  eager = false,
}: SceneBackgroundProps) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={`scene-bg ${className}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
