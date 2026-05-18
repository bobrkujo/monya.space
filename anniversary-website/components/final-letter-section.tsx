"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Heart } from "lucide-react"

export function FinalLetterSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const letterLines = [
    { text: "Год назад я не знал, что ты изменишь всё.", delay: 0.2 },
    { text: "Не знал, что найду дом в человеке.", delay: 0.5 },
    { text: "Не знал, что тишина может быть такой тёплой.", delay: 0.8 },
    { text: "", delay: 1 },
    { text: "Ты стала моим спокойствием.", delay: 1.2 },
    { text: "Моей любимой частью каждого дня.", delay: 1.5 },
    { text: "Той, ради кого хочется просыпаться.", delay: 1.8 },
    { text: "", delay: 2 },
    { text: "И если бы мне сказали выбрать этот год заново —", delay: 2.2 },
    { text: "я бы выбрал его снова.", delay: 2.5 },
    { text: "Потому что в нём была ты.", delay: 2.8 },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-sakura/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* Heart decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-12"
        >
          <Heart className="w-8 h-8 text-sakura/50" fill="currentColor" />
        </motion.div>

        {/* Letter content */}
        <div className="space-y-4 md:space-y-6">
          {letterLines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: line.delay }}
              className={`${
                line.text === ""
                  ? "h-4"
                  : "text-lg md:text-xl lg:text-2xl font-light text-cream/80 leading-relaxed"
              }`}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

        {/* Final signature */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 3.5 }}
          className="mt-16 md:mt-24"
        >
          <p className="font-handwritten text-3xl md:text-4xl text-sakura-light text-glow">
            С любовью, навсегда твой
          </p>
        </motion.div>

        {/* Year badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 4 }}
          className="mt-16"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3">
            <span className="text-cream/60 text-sm">2025</span>
            <Heart className="w-4 h-4 text-sakura" fill="currentColor" />
            <span className="text-cream/60 text-sm">2026</span>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 4.5 }}
          className="mt-24 text-cream/30 text-sm"
        >
          This is not a website. This is our memory space.
        </motion.p>
      </div>
    </section>
  )
}
