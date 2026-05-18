'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-8 px-12 md:px-16 flex items-center justify-between ${
        isScrolled ? 'bg-luxury-bg/80 backdrop-blur-md py-6' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-12">
        <Link href="/" className="group flex items-center gap-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-10 h-10 bg-luxury-black rounded-full flex items-center justify-center transition-transform group-hover:rotate-45"
          >
            <div className="w-4 h-4 border border-white rotate-45" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="text-lg font-serif font-bold tracking-[0.2em] uppercase leading-none">Oday & Yasmeen</span>
            <span className="text-[9px] uppercase tracking-[0.4em] font-medium opacity-40">Luxury Real Estate</span>
          </motion.div>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {['Collections', 'Communities', 'Investment', 'About'].map((item, i) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-[10px] uppercase tracking-[0.25em] font-bold hover:text-luxury-gold transition-colors"
            >
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
              >
                {item}
              </motion.span>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-8">
        <Link 
          href="#book"
          className="hidden md:block px-10 py-3.5 bg-luxury-black text-white rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-opacity-90 transition-all duration-300 luxury-shadow"
        >
          Consultation
        </Link>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-luxury-black"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Placeholder */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-luxury-bg border-b border-black/5 p-8 lg:hidden flex flex-col gap-6"
        >
          {['Portfolio', 'Communities', 'Invest', 'About', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-lg font-serif italic border-b border-black/5 pb-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  )
}
