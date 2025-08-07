import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Partner from './components/Partner'
import Products from './components/Products'
import Quality from './components/Quality'
import FurnitureGallery from './components/FurnitureGallery'
import Testimonials from './components/Testimonials'
import ReviewSubscribe from './components/ReviewSubscribe'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Navbar />
    <HeroSection />
    <Partner />
    <Products />
    <Quality />
    <FurnitureGallery />
    <Testimonials />
    <ReviewSubscribe />
    <Footer />
    </>
  )
}

export default App
