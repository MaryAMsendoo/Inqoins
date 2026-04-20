import FAQSection from '@/components/sections/FAQSection'
import FeaturesSection from '@/components/sections/FeauturesSection'
import HeroSection from '@/components/sections/HeroSection'
import HowItWorks from '@/components/sections/HowItWorks'
import SecuritySection from '@/components/sections/securityFeatures'
import SupportedCountries from '@/components/sections/SupportedCountries'
import Testimonials from '@/components/sections/Testimonials'
import PriceTicker from '@/components/shared/PriceTicker'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-z">
        {/* <HeroSection /> */}
        <section id="trade" className="px-4 py-12 flex flex-col gap-20">
          <HeroSection />
          <PriceTicker />
          <FeaturesSection />
          <HowItWorks />
          <SupportedCountries />
          <Testimonials />
          <SecuritySection />
          <FAQSection />
        </section>
      </main>
    </div>
  )
}