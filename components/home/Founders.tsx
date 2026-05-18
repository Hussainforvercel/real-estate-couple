'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { Instagram, Youtube, Linkedin } from 'lucide-react'

export default function Founders() {
  return (
    <section id="about" className="py-32 px-8 md:px-16 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ rotate: -5, y: 20 }}
              whileInView={{ rotate: -2, y: 0 }}
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border-4 border-white/10"
            >
              <Image 
                src="https://picsum.photos/seed/oday/800/1000"
                alt="Oday - Founder"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6">
                <span className="text-xl font-serif">Oday</span>
              </div>
            </motion.div>
            <motion.div 
              initial={{ rotate: 5, y: -20 }}
              whileInView={{ rotate: 2, y: 0 }}
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border-4 border-white/10 mt-12"
            >
              <Image 
                src="https://picsum.photos/seed/yasmeen/800/1000"
                alt="Yasmeen - Founder"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6">
                <span className="text-xl font-serif">Yasmeen</span>
              </div>
            </motion.div>
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-luxury-gold/10 blur-[120px] rounded-full" />
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-6 block">The Visionaries</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium mb-8 leading-tight">
            Meet <span className="italic">Oday & Yasmeen.</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8 font-sans">
            Known as the Real Estate Couple of Dubai, we have dedicated over a decade to helping international investors and high-net-worth individuals navigate the dynamic Dubai property market.
          </p>
          <p className="text-white/40 mb-12 font-sans">
            Our approach blends deep market analysis with a concierge-style service, ensuring every transaction is seamless, secure, and highly profitable.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Instagram size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Youtube size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Linkedin size={20} />
              </button>
            </div>
            <div className="h-0.5 w-12 bg-white/10 hidden sm:block" />
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold">Join our community of 50k+ followers</span>
          </div>
        </div>
      </div>
    </section>
  )
}
