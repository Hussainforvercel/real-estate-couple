'use client'

import { motion } from 'motion/react'
import { ShieldCheck, TrendingUp, Handshake, Globe } from 'lucide-react'

const benefits = [
  {
    title: 'High Rental Yields',
    desc: 'Average returns of 6-9%, significantly higher than London or NY.',
    icon: TrendingUp
  },
  {
    title: 'Tax-Free Capital',
    desc: '0% Capital Gains tax and 0% Income tax on your real estate investments.',
    icon: ShieldCheck
  },
  {
    title: 'Investor Visa',
    desc: 'Property investment grants you and your family the Golden Residency.',
    icon: Globe
  },
  {
    title: 'Secure Market',
    desc: 'Escrow account protection and strictly regulated developers.',
    icon: Handshake
  }
]

export default function Investment() {
  return (
    <section className="py-32 px-8 md:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-6 block">Why Dubai</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-8">
            Golden Era of <br />
            <span className="italic">Investment.</span>
          </h2>
          <p className="text-luxury-black/60 text-lg leading-relaxed mb-12 max-w-md font-sans">
            Dubai is ranked as one of the safest and most profitable cities for real estate globally in 2026.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-4"
              >
                <div className="w-10 h-10 border border-luxury-gold/30 rounded-full flex items-center justify-center text-luxury-gold">
                  <benefit.icon size={20} />
                </div>
                <h3 className="text-xl font-serif">{benefit.title}</h3>
                <p className="text-xs text-luxury-black/40 leading-relaxed uppercase tracking-wider">
                    {benefit.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
             whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
             className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl"
          >
             <div className="absolute inset-0 bg-luxury-gold/10 z-10 mix-blend-overlay" />
             <video 
               autoPlay 
               muted 
               loop 
               playsInline
               className="w-full h-full object-cover"
             >
               <source src="https://assets.mixkit.co/videos/preview/mixkit-luxury-hotel-room-view-of-dubai-44093-large.mp4" type="video/mp4" />
             </video>
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
             <div className="absolute bottom-12 left-12 right-12 text-white">
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-2 block">Market Report 2026</span>
                <p className="text-xl font-serif leading-relaxed italic">
                    &quot;The influx of global wealth continues to drive demand for limited premium assets.&quot;
                </p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
