import Navbar from './components/Navbar'
import Hero from './components/Hero'
import XFutureSection from './components/XFutureSection'
import HowItWorks from './components/HowItWorks'
import UseCases from './components/UseCases'
import TechStack from './components/TechStack'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <XFutureSection />
      <HowItWorks />
      <UseCases />
      <TechStack />
      <FinalCTA />
      <Footer />
    </div>
  )
}
