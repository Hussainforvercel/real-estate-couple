'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Instagram, ArrowUpRight } from 'lucide-react'

const reels = [
  { id: 'DYb4tHOGsMC', title: 'Luxury Living Tour', thumb: 'https://picsum.photos/seed/dubai-reel-1/600/1000' },
  { id: 'DYZT5rlmgoE', title: 'Market Insights', thumb: 'https://picsum.photos/seed/dubai-reel-2/600/1000' },
  { id: 'DVVZwnSj1PL', title: 'Palm Jumeirah Exclusive', thumb: 'https://picsum.photos/seed/dubai-reel-3/600/1000' },
  { id: 'DVS1G9GDpZG', title: 'Investor Strategy', thumb: 'https://picsum.photos/seed/dubai-reel-4/600/1000' },
  { id: 'DVQQE6LFER_', title: 'New Launch Preview', thumb: 'https://picsum.photos/seed/dubai-reel-5/600/1000' },
  { id: 'DVNurv0Ecf3', title: 'Dubai Skyline Views', thumb: 'https://picsum.photos/seed/dubai-reel-6/600/1000' },
]

export default function ReelsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    // Load Instagram embed script if not already present
    if (!document.getElementById('instagram-embed-script')) {
      const script = document.createElement('script')
      script.id = 'instagram-embed-script'
      script.src = 'https://www.instagram.com/embed.js'
      script.async = true
      script.onload = () => {
        if (window.instgrm) {
          window.instgrm.Embeds.process()
        }
      }
      document.body.appendChild(script)
    } else if (window.instgrm) {
      window.instgrm.Embeds.process()
    }
  }, [])

  return (
    <section className="py-32 px-8 md:px-16 bg-luxury-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-4 block">Inside the Portfolio</span>
            <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight text-luxury-black">
              Cinematic <br />
              <span className="italic">Field Reports.</span>
            </h2>
          </div>
          <div className="flex flex-col items-end">
            <p className="text-luxury-black/60 max-w-sm mb-6 text-right font-sans text-sm">
              Experience the Dubai luxury landscape through our curated digital tours and market analysis.
            </p>
            <a 
              href="https://www.instagram.com/realestatecoupledubai" 
              target="_blank" 
              className="flex items-center gap-3 px-8 py-3.5 bg-luxury-black text-white rounded-full hover:bg-luxury-gold transition-all duration-300 luxury-shadow group"
            >
              <Instagram size={18} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Explore All Reels</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {reels.map((reel, i) => (
            <motion.div
              key={`${reel.id}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative aspect-[9/16] rounded-[4rem] overflow-hidden bg-luxury-muted luxury-shadow border-[12px] border-white group cursor-pointer"
            >
              {/* Luxury Content Overlay */}
              <motion.div 
                animate={{ 
                  opacity: hoveredIndex === i ? 0 : 1,
                  scale: hoveredIndex === i ? 1.05 : 1
                }}
                className="absolute inset-0 z-20 transition-all duration-700 ease-out flex flex-col items-center justify-center pointer-events-none"
                style={{ 
                  background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0) 100%)' 
                }}
              >
                <div className="px-12 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <div className="flex items-center justify-center gap-3 mb-3 text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold/90">
                    <span className="w-8 h-[1px] bg-luxury-gold/30" />
                    <span>Experience</span>
                    <span className="w-8 h-[1px] bg-luxury-gold/30" />
                  </div>
                  <h3 className="text-3xl font-serif text-white tracking-tight drop-shadow-xl">{reel.title}</h3>
                </div>

                <div className="absolute bottom-16 left-12 right-12 flex justify-between items-center text-white/40">
                   <Instagram size={18} />
                   <ArrowUpRight size={22} className="text-luxury-gold" />
                </div>
              </motion.div>

              {/* Instagram Embed Container */}
              <div 
                className="absolute inset-0 z-10 w-full h-full flex items-center justify-center"
                style={{ 
                   transform: hoveredIndex === i ? 'scale(1)' : 'scale(1.1)',
                   transition: 'transform 1s cubic-bezier(0.22, 1, 0.36, 1)',
                   overflow: 'hidden',
                   backgroundImage: `url(${reel.thumb})`,
                   backgroundSize: 'cover',
                   backgroundPosition: 'center',
                   backgroundColor: '#fff'
                }}
              >
                <blockquote 
                  className="instagram-media" 
                  data-instgrm-permalink={`https://www.instagram.com/reel/${reel.id}/`} 
                  data-instgrm-version="14"
                  style={{ 
                    width: '100%', 
                    border: '0', 
                    borderRadius: '0', 
                    margin: '0', 
                    height: '100%',
                    minWidth: '100%' 
                  }}
                >
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}
