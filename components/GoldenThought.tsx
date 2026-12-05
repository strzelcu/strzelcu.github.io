'use client'

import { useEffect, useState } from 'react'

export default function GoldenThought({ thoughts }: { thoughts: string[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (thoughts.length < 2) return

    // Keep the first render identical to the static HTML before choosing a thought.
    const frame = requestAnimationFrame(() => {
      setSelectedIndex(Math.floor(Math.random() * thoughts.length))
    })
    return () => cancelAnimationFrame(frame)
  }, [thoughts])

  return (
    <q className="whitespace-pre-line [quotes:none]">{thoughts[selectedIndex] ?? thoughts[0]}</q>
  )
}
