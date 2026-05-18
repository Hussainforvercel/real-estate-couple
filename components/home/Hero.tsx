'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden flex items-center justify-center pt-24 bg-luxury-bg">
      {/* Background Text Layer */}
      <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden select-none pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[22vw] font-serif font-bold tracking-tighter leading-none text-luxury-black text-center uppercase"
        >
          ESTATES
        </motion.h1>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 flex flex-col items-center justify-center">
        
        {/* Arched Image Frame */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[700px] max-w-full h-[450px] md:h-[500px] rounded-t-[250px] rounded-b-3xl bg-luxury-accent overflow-hidden luxury-shadow border-[12px] border-white z-20"
        >
          <Image 
            src="https://picsum.photos/seed/dubai-estate/1200/800"
            alt="Signature Collection"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          
          <div className="absolute bottom-10 left-12 text-white">
            <p className="text-[10px] uppercase tracking-[0.3em] mb-2 opacity-80 font-bold">The Signature Collection</p>
            <h2 className="text-4xl font-serif">Palm Jumeirah Waterfront</h2>
          </div>

          <div className="absolute top-12 right-12 bg-white/20 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/30 text-white text-[10px] uppercase tracking-[0.2em] font-bold">
            $14,500,000
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <div className="absolute left-1/2 bottom-12 -translate-x-1/2 flex items-center gap-16 md:gap-24">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-serif leading-none mb-1">124+</span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-luxury-black/40">Projects</span>
          </div>
          <div className="w-px h-10 bg-luxury-black/5" />
          <div className="flex flex-col items-center">
            <span className="text-3xl font-serif leading-none mb-1 text-luxury-gold">$2.4B</span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-luxury-black/40">Volume</span>
          </div>
          <div className="w-px h-10 bg-luxury-black/5" />
          <div className="flex flex-col items-center">
            <span className="text-3xl font-serif leading-none mb-1">08</span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-luxury-black/40">Regions</span>
          </div>
        </div>

      </div>

      {/* Live Label */}
      <div className="absolute left-12 bottom-12 flex items-center gap-4 hidden lg:flex">
        <div className="w-2 h-2 rounded-full bg-luxury-gold animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 italic">Live: Dubai Hills Launching Now</span>
      </div>
    </section>
  )
}
