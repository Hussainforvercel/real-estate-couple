'use client'

import { motion } from 'motion/react'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Alexandra Von Berg',
    role: 'EU Tech Investor',
    content: 'Oday & Yasmeen secured us a penthouse in Volante that was not even on the market. Their network is truly elite.',
    rating: 5
  },
  {
    name: 'Mohammed Al-Said',
    role: 'Hedge Fund Partner',
    content: 'The ROI calculations provided were spot on. We have seen a 14% capital appreciation in just 18 months.',
    rating: 5
  },
  {
    name: 'James Harrington',
    role: 'Crypto Founder',
    content: 'Seamless process from viewing to handover. They handled the Golden Visa paperwork while I was traveling.',
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section className="py-32 px-8 md:px-16 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-6 block">Client Success</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium">Stories of Trust.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-black/5 relative"
            >
              <Quote className="text-luxury-gold/20 absolute top-10 right-12 w-12 h-12" />
              <div className="flex gap-1 text-luxury-gold mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-luxury-gold" />
                ))}
              </div>
              <p className="text-lg font-serif italic mb-10 text-luxury-black/80 leading-relaxed">
                &quot;{t.content}&quot;
              </p>
              <div>
                <h4 className="font-bold text-sm tracking-widest uppercase mb-1">{t.name}</h4>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
