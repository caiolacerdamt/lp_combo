import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, reduceMotion, motionMode } from './lib/gsap'
import { setLenis } from './lib/scroll'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Shock from './components/Shock.jsx'
import Filter from './components/Filter.jsx'
import Method from './components/Method.jsx'
import Products from './components/Products.jsx'
import Offer from './components/Offer.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import ContactWidget from './components/ContactWidget.jsx'

export default function App() {
  useEffect(() => {
    document.documentElement.classList.toggle('motion-full', motionMode() === 'full')
    if (reduceMotion()) return

    const lenis = new Lenis({ lerp: 0.115 })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Shock />
        <Filter />
        <Method />
        <Products />
        <Offer />
        <Faq />
      </main>
      <Footer />
      <ContactWidget />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
