"use client"

import { useState } from "react"
import { SakuraPetals } from "@/components/sakura-petals"
import { MusicToggle } from "@/components/music-toggle"
import { HeroSection } from "@/components/hero-section"
import { MemoryScrollSection } from "@/components/memory-scroll-section"
import { NightCallSection } from "@/components/night-call-section"
import { ComfortButton } from "@/components/comfort-button"
import { VoicePresenceSection } from "@/components/voice-presence-section"
import { FinalLetterSection } from "@/components/final-letter-section"

export default function AnniversaryPage() {
  const [musicPlaying, setMusicPlaying] = useState(false)

  return (
    <main className="relative min-h-screen">
      {/* Sakura petals - intensity increases with music */}
      <SakuraPetals 
        count={musicPlaying ? 40 : 25} 
        intensity={musicPlaying ? "high" : "medium"} 
      />

      {/* Music toggle */}
      <MusicToggle onPlayStateChange={setMusicPlaying} />

      {/* Sections */}
      <HeroSection />
      <MemoryScrollSection />
      <NightCallSection />
      <ComfortButton />
      <VoicePresenceSection />
      <FinalLetterSection />
    </main>
  )
}
