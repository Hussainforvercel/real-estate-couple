'use client'

import { motion } from 'motion/react'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const phoneNumber = '+971501234567' // Standard placeholder based on Contact section
  const message = 'Hello, I am interested in luxury properties in Dubai. Can you help me?'
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ 
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 2
      }}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#20ba5a] transition-colors group"
      id="whatsapp-floating-button"
    >
      <MessageCircle size={32} fill="currentColor" strokeWidth={0} />
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 bg-white text-luxury-black px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-luxury-black/5">
        Chat with us
      </div>

      {/* Ping Animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
    </motion.a>
  )
}
