import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import TrustedBy from './sections/TrustedBy'
import ServicesSection from './sections/ServicesSection'
import TeamSection from './sections/TeamSection'
import ProcessSection from './sections/ProcessSection'
import TestimonialSection from './sections/TestimonialSection'
import AboutSection from './sections/AboutSection'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroSection/>
      <AboutSection/>
      <TrustedBy/>
      <ServicesSection/>
      <TeamSection/>
      <ProcessSection/>
      <TestimonialSection/>
      <Footer/>
    </div>
  )
}

export default App