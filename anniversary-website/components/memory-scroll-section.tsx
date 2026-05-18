"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import Image from "next/image"

const OTHER_IMAGES = [
  "/images/photo_2026-05-18_18-24-04.jpg",
  "/images/photo_2026-05-18_18-24-08.jpg",
  "/images/photo_2026-05-18_18-24-11.jpg",
  "/images/photo_2026-05-18_18-24-14.jpg",
  "/images/photo_2026-05-18_18-24-16.jpg",
  "/images/photo_2026-05-18_18-24-19.jpg",
  "/images/photo_2026-05-18_18-24-22.jpg",
  "/images/photo_2026-05-18_18-24-29.jpg",
  "/images/photo_2026-05-18_18-24-31.jpg",
  "/images/photo_2026-05-18_18-24-34.jpg",
  "/images/photo_2026-05-18_18-24-36.jpg",
  "/images/photo_2026-05-18_18-24-38.jpg",
  "/images/photo_2026-05-18_18-24-43.jpg",
  "/images/photo_2026-05-18_18-24-45.jpg",
  "/images/photo_2026-05-18_18-24-48.jpg",
  "/images/photo_2026-05-18_18-25-03.jpg",
  "/images/photo_2026-05-18_18-25-06.jpg",
]

const SCRIN_IMAGES = [
  "/images/photo_2026-05-scrin1.jpg",
  "/images/photo_2026-05-scrin2.jpg",
  "/images/photo_2026-05-scrin3.jpg",
  "/images/photo_2026-05-scrin4.jpg",
]

const EMOTIONAL_TEXTS = [
  "you became my peace",
  "with you, nights feel warm",
  "you became my home",
  "the safest sound is your voice at night",
  "ordinary days became meaningful because of you",
  "every message from you feels like a gift",
  "you are my favorite notification",
  "in you, I found my calm",
]

interface MemoryCardProps {
  src: string
  index: number
  isScreenshot?: boolean
  rotation?: number
  offsetX?: number
  offsetY?: number
}

function MemoryCard({ src, index, isScreenshot = false, rotation = 0, offsetX = 0, offsetY = 0 }: MemoryCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotate: rotation - 5 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: rotation } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative"
      style={{
        marginLeft: offsetX,
        marginTop: offsetY,
      }}
    >
      <div className={`polaroid ${isScreenshot ? "bg-night-warm/90" : ""}`}>
        <div className={`relative ${isScreenshot ? "w-48 h-auto md:w-56" : "w-52 h-52 md:w-64 md:h-64"} overflow-hidden`}>
          <Image
            src={src}
            alt="Memory"
            width={isScreenshot ? 224 : 256}
            height={isScreenshot ? 400 : 256}
            className={`${isScreenshot ? "w-full h-auto" : "w-full h-full object-cover"}`}
          />
        </div>
      </div>
      {/* Soft shadow glow */}
      <div className="absolute inset-0 -z-10 bg-sakura/20 blur-2xl rounded-full scale-50" />
    </motion.div>
  )
}

interface TextFragmentProps {
  text: string
  index: number
}

function TextFragment({ text, index }: TextFragmentProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.2 }}
      className="font-handwritten text-2xl md:text-3xl text-cream/70 text-center py-16 md:py-24"
    >
      {`"${text}"`}
    </motion.p>
  )
}

export function MemoryScrollSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  // Create a mixed array of images and text for storytelling
  const createMemoryLayout = () => {
    const elements: JSX.Element[] = []
    let otherIndex = 0
    let scrinIndex = 0
    let textIndex = 0

    // First group: 3 photos + text
    for (let i = 0; i < 3 && otherIndex < OTHER_IMAGES.length; i++) {
      const rotations = [-3, 2, -1]
      const offsets = [{ x: -20, y: 0 }, { x: 40, y: 20 }, { x: -10, y: -10 }]
      elements.push(
        <MemoryCard
          key={`other-${otherIndex}`}
          src={OTHER_IMAGES[otherIndex]}
          index={i}
          rotation={rotations[i]}
          offsetX={offsets[i].x}
          offsetY={offsets[i].y}
        />
      )
      otherIndex++
    }

    if (textIndex < EMOTIONAL_TEXTS.length) {
      elements.push(
        <TextFragment key={`text-${textIndex}`} text={EMOTIONAL_TEXTS[textIndex]} index={textIndex} />
      )
      textIndex++
    }

    // Screenshot section
    if (scrinIndex < SCRIN_IMAGES.length) {
      elements.push(
        <div key="scrin-group-1" className="flex flex-wrap justify-center gap-6 py-12">
          <MemoryCard src={SCRIN_IMAGES[scrinIndex]} index={scrinIndex} isScreenshot rotation={-2} />
          {scrinIndex + 1 < SCRIN_IMAGES.length && (
            <MemoryCard src={SCRIN_IMAGES[scrinIndex + 1]} index={scrinIndex + 1} isScreenshot rotation={3} />
          )}
        </div>
      )
      scrinIndex += 2
    }

    if (textIndex < EMOTIONAL_TEXTS.length) {
      elements.push(
        <TextFragment key={`text-${textIndex}`} text={EMOTIONAL_TEXTS[textIndex]} index={textIndex} />
      )
      textIndex++
    }

    // More photos
    for (let i = 0; i < 4 && otherIndex < OTHER_IMAGES.length; i++) {
      const rotations = [2, -4, 1, -2]
      const offsets = [{ x: 30, y: 10 }, { x: -30, y: -5 }, { x: 20, y: 15 }, { x: -15, y: 0 }]
      elements.push(
        <MemoryCard
          key={`other-${otherIndex}`}
          src={OTHER_IMAGES[otherIndex]}
          index={i + 3}
          rotation={rotations[i]}
          offsetX={offsets[i].x}
          offsetY={offsets[i].y}
        />
      )
      otherIndex++
    }

    if (textIndex < EMOTIONAL_TEXTS.length) {
      elements.push(
        <TextFragment key={`text-${textIndex}`} text={EMOTIONAL_TEXTS[textIndex]} index={textIndex} />
      )
      textIndex++
    }

    // More screenshots
    if (scrinIndex < SCRIN_IMAGES.length) {
      elements.push(
        <div key="scrin-group-2" className="flex flex-wrap justify-center gap-6 py-12">
          <MemoryCard src={SCRIN_IMAGES[scrinIndex]} index={scrinIndex} isScreenshot rotation={1} />
          {scrinIndex + 1 < SCRIN_IMAGES.length && (
            <MemoryCard src={SCRIN_IMAGES[scrinIndex + 1]} index={scrinIndex + 1} isScreenshot rotation={-2} />
          )}
        </div>
      )
      scrinIndex += 2
    }

    // Remaining texts interleaved with remaining photos
    while (otherIndex < OTHER_IMAGES.length || textIndex < EMOTIONAL_TEXTS.length) {
      if (textIndex < EMOTIONAL_TEXTS.length) {
        elements.push(
          <TextFragment key={`text-${textIndex}`} text={EMOTIONAL_TEXTS[textIndex]} index={textIndex} />
        )
        textIndex++
      }

      for (let i = 0; i < 3 && otherIndex < OTHER_IMAGES.length; i++) {
        const rotation = (Math.random() - 0.5) * 8
        const offsetX = (Math.random() - 0.5) * 60
        elements.push(
          <MemoryCard
            key={`other-${otherIndex}`}
            src={OTHER_IMAGES[otherIndex]}
            index={otherIndex}
            rotation={rotation}
            offsetX={offsetX}
          />
        )
        otherIndex++
      }
    }

    return elements
  }

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Parallax background glow */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-1/4 left-0 w-full h-96 bg-gradient-to-r from-sakura/5 via-sakura-dark/10 to-sakura/5 blur-3xl" />
        <div className="absolute top-2/3 right-0 w-2/3 h-64 bg-sakura/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section intro */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-light text-cream/90 mb-4">
            our fragments of time
          </h2>
          <p className="font-handwritten text-xl text-sakura-light/70">
            каждый момент с тобой — сокровище
          </p>
        </motion.div>

        {/* Memory grid - scattered layout */}
        <div className="flex flex-col items-center gap-8 md:gap-12">
          {createMemoryLayout()}
        </div>
      </div>
    </section>
  )
}
