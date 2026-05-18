'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Calculator, TrendingUp, DollarSign, Percent } from 'lucide-react'

export default function ROICalculator() {
  const [purchasePrice, setPurchasePrice] = useState(5000000)
  const [annualRent, setAnnualRent] = useState(350000)
  const [expenses, setExpenses] = useState(25000)

  const netROI = (((annualRent - expenses) / purchasePrice) * 100).toFixed(2)
  const monthlyIncome = ((annualRent - expenses) / 12).toLocaleString()

  return (
    <section id="invest" className="py-32 bg-[#f4f2ee]">
      <div className="max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold mb-6 block">Wealth Management</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-8">
            Intelligence <br />
            Behind <span className="italic">Wealth.</span>
          </h2>
          <p className="text-luxury-black/60 text-lg mb-12 max-w-md leading-relaxed">
            Dubai property market consistently offers yields between 6-10%. Use our interactive tool to estimate your investment performance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5">
              <div className="flex items-center gap-3 mb-4">
                <DollarSign className="w-5 h-5 text-luxury-gold" />
                <span className="text-xs uppercase font-bold tracking-widest opacity-60">Monthly Net</span>
              </div>
              <span className="text-3xl font-serif">AED {monthlyIncome}</span>
            </div>
            <div className="bg-luxury-black text-white p-8 rounded-3xl shadow-xl shadow-luxury-black/20">
              <div className="flex items-center gap-3 mb-4">
                <Percent className="w-5 h-5 text-luxury-gold" />
                <span className="text-xs uppercase font-bold tracking-widest opacity-60">Expected ROI</span>
              </div>
              <span className="text-3xl font-serif text-luxury-gold">{netROI}%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl shadow-black/5 border border-black/5">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-luxury-bg rounded-2xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-luxury-black" />
            </div>
            <h3 className="text-2xl font-serif">ROI Estimator</h3>
          </div>

          <div className="space-y-12">
            {/* Purchase Price Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Purchase Price (AED)</label>
                <span className="text-xl font-serif">{(purchasePrice / 1000000).toFixed(1)}M</span>
              </div>
              <input 
                type="range" 
                min="1000000" 
                max="50000000" 
                step="500000"
                value={purchasePrice} 
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
              />
            </div>

            {/* Annual Rent Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Annual Rental Income (AED)</label>
                <span className="text-xl font-serif">{(annualRent / 1000).toFixed(0)}K</span>
              </div>
              <input 
                type="range" 
                min="50000" 
                max="5000000" 
                step="10000"
                value={annualRent} 
                onChange={(e) => setAnnualRent(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
              />
            </div>

            {/* Expenses Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-60">Mgmt & Maint (Annual)</label>
                <span className="text-xl font-serif">{(expenses / 1000).toFixed(0)}K</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="500000" 
                step="5000"
                value={expenses} 
                onChange={(e) => setExpenses(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
              />
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-black/5">
            <div className="flex items-start gap-4 p-6 bg-luxury-gold/5 rounded-3xl">
              <TrendingUp className="w-5 h-5 text-luxury-gold shrink-0 mt-1" />
              <p className="text-xs text-luxury-black/60 leading-relaxed font-sans">
                Notice: These figures are estimates. Actual ROI varies by property type, location-specific demand, and seasonal fluctuations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
