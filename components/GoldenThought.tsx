'use client'

import { useEffect, useState } from 'react'

export default function GoldenThought({ thoughts }: { thoughts: string[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  useEffect(() => {
    if (thoughts.length < 2) return

    const frame = requestAnimationFrame(() => {
      setSelectedIndex(Math.floor(Math.random() * thoughts.length))
    })
    return () => cancelAnimationFrame(frame)
  }, [thoughts])

  if (thoughts.length === 1) {
    return <q className="whitespace-pre-line [quotes:none]">{thoughts[0]}</q>
  }

  const selectedThought = selectedIndex === null ? undefined : thoughts[selectedIndex]

  return (
    <span className="block min-h-lh whitespace-pre-line [quotes:none]">
      {selectedThought !== undefined && <q>{selectedThought}</q>}
      <noscript>
        <q>{thoughts[0]}</q>
      </noscript>
    </span>
  )
}
