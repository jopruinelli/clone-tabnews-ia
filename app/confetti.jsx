'use client'

import { useEffect, useState } from 'react'

export default function Confetti() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [ConfettiCanvas, setConfettiCanvas] = useState(null)

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    if (motionPreference.matches) return

    const updateDimensions = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight })

    updateDimensions()
    window.addEventListener('resize', updateDimensions)

    import('react-confetti').then(({ default: component }) => {
      setConfettiCanvas(() => component)
    })

    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  if (!ConfettiCanvas) return null

  return (
    <div className="confetti-layer" aria-hidden="true">
      <ConfettiCanvas
        width={dimensions.width}
        height={dimensions.height}
        numberOfPieces={280}
        recycle={false}
        gravity={0.18}
      />
    </div>
  )
}
