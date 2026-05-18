'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { Play, Instagram, Youtube } from 'lucide-react'

const videos = [
  { id: 1, type: 'reel', thumbnail: 'https://picsum.photos/seed/reel1/600/1000', title: 'Touring $40M Mansion', platform: 'Instagram' },
  { id: 2, type: 'youtube', thumbnail: 'https://picsum.photos/seed/yt1/1000/600', title: 'Dubai Market Analysis 2026', platform: 'YouTube' },
  { id: 3, type: 'reel', thumbnail: 'https://picsum.photos/seed/reel2/600/1000', title: 'Why Palm Jumeirah?', platform: 'Instagram' },
  { id: 4, type: 'reel', thumbnail: 'https://picsum.photos/seed/reel3/600/1000', title: 'Penthouse Reveal', platform: 'Instagram' },
]

export default function VideoFeed() {
  return (
    <section className="py-32 px-8 md:px-16 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-4 block">Social Media Presence</span>
            <h2 className="text-5xl md:text-7xl font-serif font-medium">Digital Tours.</h2>
          </div>
          <div className="flex gap-4">
             <button className="flex items-center gap-3 px-6 py-3 border border-black/10 rounded-full hover:bg-black hover:text-white transition-all">
                <Instagram size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Follow IG</span>
             </button>
             <button className="flex items-center gap-3 px-6 py-3 border border-black/10 rounded-full hover:bg-black hover:text-white transition-all">
                <Youtube size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Subscribe YT</span>
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((vid, i) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-[2.5rem] overflow-hidden group cursor-pointer ${
                vid.type === 'youtube' ? 'lg:col-span-1 border border-black/5' : 'aspect-[9/16]'
              }`}
            >
              <Image 
                src={vid.thumbnail}
                alt={vid.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Play className="fill-white w-6 h-6 ml-1" />
                </div>
                <h3 className="text-lg font-serif mb-2">{vid.title}</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                    {vid.platform}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
