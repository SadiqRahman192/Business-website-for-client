import './App.css'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import MiniNav from './components/MiniNav'
import HeroSection from './components/HeroSection'
import Welcome from './components/Welcome'
import OfferSection from './components/OfferSection'
import WhyChoose from './components/WhyChoose'
import WhatWeOffer from './components/WhatWeOffer'
import PackageSection from './components/PackageSection'
import Footer from './components/Footer'
import ContactUs from './components/ContactUs'

function App() {
  return (
    <>
      <MiniNav />
      <Header />
      <Routes>
        <Route path="/" element={
            <><div id="home">
            <HeroSection />
          </div><div id="about-us">
              <Welcome />
            </div><div id="our-services">
              <OfferSection />
            </div><div id="why-choose">
              <WhyChoose />
            </div><div id="what-we-offer">
              <WhatWeOffer />
            </div><div id="packages">
              <PackageSection />
            </div><div id="contact-us">
              <Footer />
            </div></>
        } />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </>
  )
}

export default App
