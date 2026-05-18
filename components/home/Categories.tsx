'use client'

import { motion } from 'motion/react'
import { Home, Waves, Building2, Gem, Clock } from 'lucide-react'

const categories = [
  { name: 'Luxury Villas', icon: Home, desc: 'Private estates & mansions' },
  { name: 'Waterfront', icon: Waves, desc: 'Breathtaking sea views' },
  { name: 'Penthouses', icon: Building2, desc: 'Sky-high luxury living' },
  { name: 'Branded', icon: Gem, desc: 'Fashion-house interiors' },
  { name: 'Off-plan', icon: Clock, desc: 'High ROI investments' },
]

export default function Categories() {
  return (
    <section className="py-24 bg-luxury-black text-white px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
          <h2 className="text-4xl md:text-5xl font-serif">Property Excellence.</h2>
          <div className="flex items-center gap-4">
            <div className="h-px w-24 bg-white/20" />
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold">Select Your Niche</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/5 p-8 rounded-[2rem] hover:bg-white/10 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-luxury-gold/20 rounded-2xl flex items-center justify-center mb-6 text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-colors">
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif mb-2">{cat.name}</h3>
              <p className="text-xs text-white/40 leading-relaxed uppercase tracking-wider">
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
