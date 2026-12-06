import { CallToActionSection } from '../components/CallToActionSection.jsx'
import { EditorialControlSection } from '../components/EditorialControlSection.jsx'
import { FeaturesSection } from '../components/FeaturesSection.jsx'
import { HeroSection } from '../components/HeroSection.jsx'
import { HowItWorksSection } from '../components/HowItWorksSection.jsx'

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <EditorialControlSection />
      <CallToActionSection />
    </>
  )
}
