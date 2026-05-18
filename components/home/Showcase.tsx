'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Bed, Bath, Square, MapPin } from 'lucide-react'
import { useState } from 'react'

const properties = [
  {
    id: 1,
    title: 'The Sky Villa',
    location: 'Business Bay',
    price: 'AED 15,200,000',
    beds: 4,
    baths: 5,
    area: '4,500 Sq.Ft',
    image: 'https://picsum.photos/seed/villa-sky/1600/900'
  },
  {
    id: 2,
    title: 'Azure Penthouse',
    location: 'Dubai Marina',
    price: 'AED 8,950,000',
    beds: 3,
    baths: 3,
    area: '3,200 Sq.Ft',
    image: 'https://picsum.photos/seed/pent-azure/1600/900'
  },
  {
    id: 3,
    title: 'Mansion One',
    location: 'Jumeirah Bay Island',
    price: 'AED 125,000,000',
    beds: 7,
    baths: 9,
    area: '15,000 Sq.Ft',
    image: 'https://picsum.photos/seed/mansion-one/1600/900'
  }
]

export default function Showcase() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-32 px-8 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-4 block">Limited Collection</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium">Curated Assets.</h2>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setActive((prev) => (prev > 0 ? prev - 1 : properties.length - 1))}
            className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-luxury-black hover:text-white transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActive((prev) => (prev < properties.length - 1 ? prev + 1 : 0))}
            className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-luxury-black hover:text-white transition-all"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative">
        <motion.div 
          className="flex gap-8 transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${active * (100 + 2)}%)` }}
        >
          {properties.map((prop) => (
            <div key={prop.id} className="min-w-full md:min-w-[80%] lg:min-w-[70%]">
              <div className="relative h-[500px] md:h-[600px] rounded-[4rem] overflow-hidden group border-[12px] border-white luxury-shadow">
                <Image 
                  src={prop.image}
                  alt={prop.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-10 left-10 md:left-16 right-10 md:right-16 flex flex-col md:flex-row md:items-end justify-between gap-6 overflow-hidden">
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2 text-luxury-gold">
                      <MapPin className="w-4 h-4" />
                      <span className="text-[10px] uppercase font-bold tracking-widest">{prop.location}</span>
                    </div>
                    <h3 className="text-3xl md:text-5xl font-serif text-white">{prop.title}</h3>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 p-6 md:p-8 rounded-[2rem] flex items-center gap-8 text-white min-w-[300px]"
                  >
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-luxury-gold" />
                      <span className="text-sm font-bold">{prop.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-4 h-4 text-luxury-gold" />
                      <span className="text-sm font-bold">{prop.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square className="w-4 h-4 text-luxury-gold" />
                      <span className="text-sm font-bold">{prop.area}</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
