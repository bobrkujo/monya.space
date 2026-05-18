"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

const MAIN_IMAGES = [
  "/images/photo_2026-05-main1.jpg",
  "/images/photo_2026-05-main2.jpg",
  "/images/photo_2026-05-main3.jpg",
]

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % MAIN_IMAGES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timeout)
  }, [])

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background images with crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={MAIN_IMAGES[currentImage]}
              alt="Our memory"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            {/* Cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Soft glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sakura/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-sakura-dark/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 40 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-wide text-cream text-glow mb-6">
            365 days
          </h1>
          <p className="text-2xl sm:text-3xl md:text-4xl font-light text-cream/80 mb-4">
            beside you
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 1.5 }}
        >
          <p className="font-handwritten text-3xl sm:text-4xl text-sakura-light mt-8">
            for my жаным
          </p>
        </motion.div>

        {/* Image indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="flex justify-center gap-2 mt-12"
        >
          {MAIN_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                index === currentImage
                  ? "bg-sakura w-8"
                  : "bg-cream/30 hover:bg-cream/50"
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 1, delay: 2.5 }}
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-cream/60 hover:text-cream transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  )
}
