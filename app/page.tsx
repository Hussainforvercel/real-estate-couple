import Navbar from '@/components/home/Navbar'
import Hero from '@/components/home/Hero'
import Communities from '@/components/home/Communities'
import Categories from '@/components/home/Categories'
import Investment from '@/components/home/Investment'
import ROICalculator from '@/components/home/ROICalculator'
import Showcase from '@/components/home/Showcase'
import Testimonials from '@/components/home/Testimonials'
import ReelsSection from '@/components/home/ReelsSection'
import Founders from '@/components/home/Founders'
import Contact from '@/components/home/Contact'
import Footer from '@/components/home/Footer'
import WhatsAppButton from '@/components/home/WhatsAppButton'

export default function Home() {
  return (
    <main className="relative bg-luxury-bg selection:bg-luxury-gold selection:text-white">
      <Navbar />
      <Hero />
      <Showcase />
      <Communities />
      <Categories />
      <Investment />
      <ROICalculator />
      <ReelsSection />
      <Testimonials />
      <Founders />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
