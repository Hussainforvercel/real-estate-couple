'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const communities = [
  {
    name: 'Palm Jumeirah',
    tagline: 'Iconic Waterfront Living',
    image: 'https://picsum.photos/seed/palm-dubai/800/800',
    count: '156 Properties',
    color: 'bg-blue-100'
  },
  {
    name: 'Downtown Dubai',
    tagline: 'Heart of the Metropolis',
    image: 'https://picsum.photos/seed/downtown-dubai/800/800',
    count: '243 Properties',
    color: 'bg-slate-100'
  },
  {
    name: 'Dubai Hills',
    tagline: 'The Green Heart of Dubai',
    image: 'https://picsum.photos/seed/dubai-hills/800/800',
    count: '98 Properties',
    color: 'bg-green-100'
  },
  {
    name: 'Dubai Marina',
    tagline: 'Modern Yacht Lifestyle',
    image: 'https://picsum.photos/seed/dubai-marina/800/800',
    count: '187 Properties',
    color: 'bg-cyan-100'
  },
  {
    name: 'Business Bay',
    tagline: 'Commercial & Luxury Hub',
    image: 'https://picsum.photos/seed/business-bay/800/800',
    count: '210 Properties',
    color: 'bg-indigo-100'
  },
  {
    name: 'JVC',
    tagline: 'Community & Value',
    image: 'https://picsum.photos/seed/jvc-dubai/800/800',
    count: '320 Properties',
    color: 'bg-orange-100'
  }
]

export default function Communities() {
  return (
    <section id="communities" className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="max-w-xl">
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-4 block">Destination Portfolio</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight">
            Curated <br />
            Communities.
          </h2>
        </div>
        <p className="text-luxury-black/60 max-w-sm mb-4">
          From the iconic shores of the Palm to the lush greens of Dubai Hills, we span the most sought-after neighborhoods.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {communities.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            className="group relative h-[500px] rounded-[3rem] overflow-hidden cursor-pointer luxury-shadow border-[8px] border-white"
          >
            <Image 
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <span className="text-[10px] font-bold uppercase tracking-widest text-luxury-gold mb-2 block">
                {item.count}
              </span>
              <h3 className="text-3xl font-serif text-white mb-2">{item.name}</h3>
              <p className="text-white/60 text-sm mb-6 max-w-[200px] leading-relaxed">
                {item.tagline}
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-luxury-gold group-hover:border-luxury-gold transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore Now
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
