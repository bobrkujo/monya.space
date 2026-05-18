"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"

export function NightCallSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-200px" })
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const glowIntensity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.1, 0.3, 0.1])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24"
      style={{ background: "linear-gradient(to bottom, var(--background), #0a0508, var(--background))" }}
    >
      {/* Window glow effect */}
      <motion.div
        style={{ opacity: glowIntensity }}
        className="absolute top-1/4 right-1/4 w-64 h-96 bg-amber-900/20 rounded-lg blur-3xl"
      />
      
      {/* Floating dust particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cream/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-5xl font-light text-cream/90 mb-8 leading-relaxed">
            I remember our night calls the most
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="space-y-8"
        >
          <p className="text-xl md:text-2xl text-cream/60 font-light leading-relaxed">
            when everything became quiet
          </p>
          <p className="text-xl md:text-2xl text-cream/60 font-light leading-relaxed">
            except your voice
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-16"
        >
          <p className="font-handwritten text-3xl md:text-4xl text-sakura-light/80">
            {"that's when I understood what home feels like"}
          </p>
        </motion.div>

        {/* 2AM indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 1.5 }}
          className="mt-20"
        >
          <span className="text-6xl md:text-8xl font-light text-cream/10">
            2:00
          </span>
          <span className="block text-sm text-cream/30 mt-2 tracking-widest">AM</span>
        </motion.div>
      </motion.div>

      {/* Ambient warm glow from bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-sakura/5 to-transparent pointer-events-none" />
    </section>
  )
}
