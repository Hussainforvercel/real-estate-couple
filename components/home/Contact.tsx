'use client'

import { motion } from 'motion/react'
import { Send, Phone, MessageSquare, Calendar } from 'lucide-react'

export default function Contact() {
  return (
    <section id="book" className="py-32 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-luxury-black text-white rounded-[5rem] p-12 md:p-24 relative overflow-hidden luxury-shadow">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-luxury-gold/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-8 block">Inquire Privately</span>
              <h2 className="text-5xl md:text-8xl font-serif font-medium leading-[1.1] mb-12">
                Begin Your <br />
                <span className="italic">Legacy.</span>
              </h2>
              
              <div className="space-y-10">
                <a href="tel:+971501234567" className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:text-black transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-40 block mb-1">Direct Line</span>
                    <span className="text-xl font-serif">+971 50 123 4567</span>
                  </div>
                </a>

                <a 
                  href={`https://wa.me/971501234567?text=${encodeURIComponent('Hello, I am interested in luxury properties in Dubai.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#25D366] group-hover:border-[#25D366] transition-all duration-300">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-40 block mb-1">WhatsApp Chat</span>
                    <span className="text-xl font-serif">Instant Support</span>
                  </div>
                </a>

                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white group-hover:text-black transition-all duration-300">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-40 block mb-1">Schedule Call</span>
                    <span className="text-xl font-serif">Book Consultation</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[3rem]">
              <h3 className="text-2xl font-serif mb-8">Asset Profile Inquiry</h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Full Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxury-gold outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Investment Budget</label>
                    <select className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxury-gold outline-none transition-colors appearance-none">
                      <option className="bg-luxury-black">AED 5M - 10M</option>
                      <option className="bg-luxury-black">AED 10M - 25M</option>
                      <option className="bg-luxury-black">AED 25M+</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Property Interest</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxury-gold outline-none transition-colors" placeholder="Palm Jumeirah Villas / Branded Residences" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Direct Message</label>
                  <textarea rows={3} className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxury-gold outline-none transition-colors resize-none" placeholder="Share your specific requirements..." />
                </div>

                <button className="w-full py-6 bg-luxury-gold text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-3">
                  Send Inquiry
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
