"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, X } from "lucide-react"

export function VoicePresenceSection() {
  const [isRevealed, setIsRevealed] = useState(false)

  return (
    <section className="relative py-24 md:py-32 flex flex-col items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sakura/5 rounded-full blur-3xl" />
      </div>

      <motion.button
        onClick={() => setIsRevealed(true)}
        className="group glass rounded-full px-8 py-5 transition-all hover:bg-sakura/10"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="flex items-center gap-3 text-cream/80 group-hover:text-cream">
          <Mic className="w-5 h-5 text-sakura" />
          <span className="font-handwritten text-2xl">нажми если скучаешь по моему голосу</span>
        </span>
      </motion.button>

      {/* Revealed content */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            onClick={() => setIsRevealed(false)}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              className="absolute inset-0 bg-background/80"
            />

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative glass rounded-2xl p-8 md:p-12 max-w-xl w-full soft-glow text-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setIsRevealed(false)}
                className="absolute top-4 right-4 text-cream/50 hover:text-cream transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Voice wave animation */}
              <motion.div
                className="flex items-center justify-center gap-1 mb-8"
              >
                {Array.from({ length: 7 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-sakura rounded-full"
                    animate={{
                      height: [12, 32, 20, 40, 16, 28, 12],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-6"
              >
                <p className="font-handwritten text-3xl md:text-4xl text-sakura-light leading-relaxed">
                  Закрой глаза...
                </p>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-lg text-cream/70 leading-relaxed"
                >
                  Представь как я шепчу тебе:
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="font-handwritten text-2xl md:text-3xl text-cream/90 leading-relaxed"
                >
                  {`"Ты мой самый любимый человек на свете. Я рядом. Всегда."`}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="text-cream/50 text-sm pt-4"
                >
                  ...даже когда меня нет рядом, мой голос с тобой
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
