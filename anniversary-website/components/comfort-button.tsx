"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, X } from "lucide-react"

export function ComfortButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [showPetals, setShowPetals] = useState(false)

  const handleOpen = () => {
    setShowPetals(true)
    setTimeout(() => {
      setIsOpen(true)
      setShowPetals(false)
    }, 800)
  }

  return (
    <section className="relative py-32 flex items-center justify-center">
      {/* Petal burst effect */}
      <AnimatePresence>
        {showPetals && (
          <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{
                  scale: 1,
                  x: (Math.random() - 0.5) * 600,
                  y: (Math.random() - 0.5) * 600,
                  opacity: 0,
                  rotate: Math.random() * 360,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="8"
                    ry="10"
                    fill="#ffb6c1"
                    transform="rotate(-30 12 12)"
                  />
                </svg>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.button
        onClick={handleOpen}
        className="group glass rounded-full px-8 py-5 transition-all hover:bg-sakura/10"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="flex items-center gap-3 text-cream/80 group-hover:text-cream">
          <Heart className="w-5 h-5 text-sakura" />
          <span className="font-handwritten text-2xl">если тебе грустно нажми сюда</span>
        </span>
      </motion.button>

      {/* Overlay Letter */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            onClick={() => setIsOpen(false)}
          >
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              className="absolute inset-0 bg-background/80"
            />

            {/* Letter content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative glass rounded-2xl p-8 md:p-12 max-w-2xl w-full max-h-[80vh] overflow-y-auto soft-glow"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-cream/50 hover:text-cream transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-6 text-cream/90">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="font-handwritten text-2xl text-sakura-light"
                >
                  жаным...
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-lg leading-relaxed"
                >
                  Если ты это читаешь — значит тебе нужно было что-то тёплое. 
                  И я хочу, чтобы ты знала: что бы ни случилось — ты справишься.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-lg leading-relaxed"
                >
                  Ты сильнее, чем думаешь. Ты красивее, чем видишь. 
                  И ты намного важнее, чем можешь себе представить.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-lg leading-relaxed"
                >
                  Помни — плохие дни проходят. А я остаюсь. 
                  Рядом. Всегда. Не как обещание — как факт.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="text-lg leading-relaxed"
                >
                  Закрой глаза. Выдохни. Представь, что я рядом, 
                  и моя рука держит твою. Потому что так и есть — 
                  просто расстояние иногда мешает почувствовать.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 }}
                  className="font-handwritten text-2xl text-sakura-light pt-4"
                >
                  Ты моя. А я — твой.
                  <br />
                  Навсегда. ♡
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
