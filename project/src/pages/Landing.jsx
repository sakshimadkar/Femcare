import Hero from '../components/landing/Hero'
import TrustedStrip from '../components/landing/TrustedStrip'
import Features from '../components/landing/Features'
import AISection from '../components/landing/AISection'
import HealthTimeline from '../components/landing/HealthTimeline'
import DashboardPreview from '../components/landing/DashboardPreview'
import Testimonials from '../components/landing/Testimonials'
import DoctorReports from '../components/landing/DoctorReports'
import FAQ from '../components/landing/FAQ'
import FinalCTA from '../components/landing/FinalCTA'

export default function Landing() {
  return (
    <>
      <Hero />
      <TrustedStrip />
      <Features />
      <AISection />
      <HealthTimeline />
      <DashboardPreview />
      <Testimonials />
      <DoctorReports />
      <FAQ id="faq" />
      <FinalCTA />
    </>
  )
}
