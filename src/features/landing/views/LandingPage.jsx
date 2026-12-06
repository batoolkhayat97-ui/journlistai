import { CallToActionSection } from './CallToActionSection.jsx'
import { EditorialControlSection } from './EditorialControlSection.jsx'
import { FeaturesSection } from './FeaturesSection.jsx'
import { HeroSection } from './HeroSection.jsx'
import { HowItWorksSection } from './HowItWorksSection.jsx'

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
