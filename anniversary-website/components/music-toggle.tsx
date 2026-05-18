"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Volume2, VolumeX } from "lucide-react"

interface MusicToggleProps {
  audioSrc?: string
  onPlayStateChange?: (isPlaying: boolean) => void
}

export function MusicToggle({ 
  audioSrc = "/audio/mahabbatym.mp3",
  onPlayStateChange 
}: MusicToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isRevealed, setIsRevealed] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio(audioSrc)
    audioRef.current.loop = true
    audioRef.current.volume = 0

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [audioSrc])

  const fadeAudio = (audio: HTMLAudioElement, targetVolume: number, duration: number) => {
    const startVolume = audio.volume
    const volumeDiff = targetVolume - startVolume
    const steps = 30
    const stepDuration = duration / steps
    let currentStep = 0

    const fadeInterval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      audio.volume = Math.max(0, Math.min(1, startVolume + volumeDiff * easeProgress))

      if (currentStep >= steps) {
        clearInterval(fadeInterval)
        audio.volume = targetVolume
      }
    }, stepDuration)
  }

  const togglePlay = async () => {
    if (!audioRef.current) return

    if (isPlaying) {
      fadeAudio(audioRef.current, 0, 1000)
      setTimeout(() => {
        audioRef.current?.pause()
      }, 1000)
      setIsPlaying(false)
      onPlayStateChange?.(false)
    } else {
      try {
        await audioRef.current.play()
        fadeAudio(audioRef.current, 0.4, 2000)
        setIsPlaying(true)
        setIsRevealed(true)
        onPlayStateChange?.(true)
      } catch (error) {
        console.log("[v0] Audio playback failed:", error)
      }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.button
            key="reveal"
            onClick={togglePlay}
            className="glass rounded-full px-5 py-3 text-sm text-cream/80 hover:text-cream transition-colors animate-pulse-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <span className="font-handwritten text-lg">включить нашу атмосферу</span>
          </motion.button>
        ) : (
          <motion.button
            key="toggle"
            onClick={togglePlay}
            className="glass rounded-full p-4 text-cream/80 hover:text-cream transition-all"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isPlaying ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
