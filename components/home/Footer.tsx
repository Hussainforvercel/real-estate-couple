'use client'

import Link from 'next/link'
import { Instagram, Youtube, Linkedin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-luxury-bg border-t border-black/5 pt-24 pb-12 px-8 md:px-16 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold tracking-tighter uppercase leading-none">Real Estate Couple</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">Dubai Luxury Advisors</span>
            </div>
            <p className="text-sm text-luxury-black/60 leading-relaxed max-w-xs">
              Curating the finest waterfront estates, sky-villas, and investment opportunities in Dubai&apos;s most exclusive postcodes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] mb-10 opacity-40">Portfolio</h4>
            <ul className="space-y-4">
              {['Off-plan Projects', 'Ready Properties', 'Luxury Villas', 'Sky Penthouses', 'Commercial Hubs'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-xs uppercase tracking-widest font-bold hover:text-luxury-gold transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] mb-10 opacity-40">Global Hubs</h4>
            <ul className="space-y-4">
              {['Downtown Dubai', 'Palm Jumeirah', 'Dubai Hills', 'Marina & Harbour', 'Business Bay'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-xs uppercase tracking-widest font-bold hover:text-luxury-gold transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] mb-10 opacity-40">Newsletter</h4>
            <p className="text-xs text-luxury-black/60 mb-6 leading-relaxed">
              Subscribe to receive weekly off-market property alerts and private investment reports.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-white border border-black/5 rounded-full px-6 py-4 text-xs outline-none focus:border-luxury-gold"
              />
              <button className="absolute right-2 top-1.5 bottom-1.5 px-6 bg-luxury-black text-white rounded-full text-[10px] font-bold uppercase tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">
              © 2026 REAL ESTATE COUPLE DUBAI. ALL RIGHTS RESERVED.
            </span>
            <div className="flex gap-6">
              <Link href="#" className="text-[10px] uppercase font-bold tracking-widest opacity-40 hover:opacity-100 transition-opacity">Privacy Policy</Link>
              <Link href="#" className="text-[10px] uppercase font-bold tracking-widest opacity-40 hover:opacity-100 transition-opacity">Terms of Service</Link>
            </div>
          </div>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] uppercase font-bold tracking-[0.3em]"
          >
            <span>Back to top</span>
            <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-luxury-gold group-hover:border-luxury-gold transition-all">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  )
}
