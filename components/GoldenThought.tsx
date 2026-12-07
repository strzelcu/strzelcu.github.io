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
    <span className="grid whitespace-pre-line [quotes:none]">
      {/* Stack invisible copies so the tallest thought reserves the space. */}
      {thoughts.map((thought, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="col-start-1 row-start-1"
          style={{ visibility: 'hidden' }}
        >
          {thought}
        </span>
      ))}
      {selectedThought !== undefined && (
        <q className="col-start-1 row-start-1">{selectedThought}</q>
      )}
      <noscript className="col-start-1 row-start-1">
        <q>{thoughts[0]}</q>
      </noscript>
    </span>
  )
}
