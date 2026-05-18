"use client"

import { useCallback, useEffect, useState } from "react"

interface Petal {
  id: number
  x: number
  delay: number
  duration: number
  size: number
  opacity: number
  swayAmount: number
}

interface SakuraPetalsProps {
  count?: number
  intensity?: "low" | "medium" | "high"
}

export function SakuraPetals({ count = 25, intensity = "medium" }: SakuraPetalsProps) {
  const [petals, setPetals] = useState<Petal[]>([])

  const intensityMultiplier = intensity === "high" ? 1.5 : intensity === "low" ? 0.5 : 1

  const createPetal = useCallback((id: number): Petal => ({
    id,
    x: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 15 + Math.random() * 20,
    size: 8 + Math.random() * 12,
    opacity: 0.3 + Math.random() * 0.4 * intensityMultiplier,
    swayAmount: 20 + Math.random() * 40,
  }), [intensityMultiplier])

  useEffect(() => {
    const initialPetals = Array.from({ length: count }, (_, i) => createPetal(i))
    setPetals(initialPetals)
  }, [count, createPetal])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-fall"
          style={{
            left: `${petal.x}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            opacity: petal.opacity,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            className="animate-float"
            style={{
              animationDuration: `${3 + Math.random() * 2}s`,
              filter: "drop-shadow(0 0 4px rgba(255, 182, 193, 0.5))",
            }}
          >
            <ellipse
              cx="12"
              cy="12"
              rx="8"
              ry="10"
              fill="url(#petalGradient)"
              transform="rotate(-30 12 12)"
            />
            <defs>
              <radialGradient id="petalGradient" cx="30%" cy="30%">
                <stop offset="0%" stopColor="#ffd1dc" />
                <stop offset="50%" stopColor="#ffb6c1" />
                <stop offset="100%" stopColor="#ff91a4" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      ))}
    </div>
  )
}
