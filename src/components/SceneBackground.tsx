import { useDatamoshTrails } from '@/hooks/useDatamoshTrails'
import { useRef } from 'react'

type SceneBackgroundProps = {
  src: string
  alt?: string
  className?: string
  eager?: boolean
  mosh?: boolean
}

export default function SceneBackground({
  src,
  alt = '',
  className = '',
  eager = false,
  mosh = false,
}: SceneBackgroundProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useDatamoshTrails(imgRef, canvasRef, mosh)

  return (
    <>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        className={`scene-bg ${className}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {mosh && (
        <canvas
          ref={canvasRef}
          className={`scene-bg scene-mosh ${className}`}
          aria-hidden="true"
          hidden
        />
      )}
    </>
  )
}
