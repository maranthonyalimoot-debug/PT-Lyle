import NavBar              from '@/components/NavBar'
import Hero                from '@/components/Hero'
import ServicesSection     from '@/components/ServicesSection'
import BookingFlow         from '@/components/BookingFlow'
import PractitionerSection from '@/components/PractitionerSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQSection          from '@/components/FAQSection'
import Footer              from '@/components/Footer'
import FloatingContact     from '@/components/FloatingContact'

export default function Home() {
  return (
    <main className="bg-cream">
      <NavBar />
      <Hero />
      <ServicesSection />
      <BookingFlow />
      <PractitionerSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
      <FloatingContact />
    </main>
  )
}
