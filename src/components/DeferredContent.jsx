import { useEffect } from 'react'
import { ScrollTrigger } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'

import Shock from './Shock.jsx'
import Filter from './Filter.jsx'
import Method from './Method.jsx'
import Products from './Products.jsx'
import Offer from './Offer.jsx'
import Faq from './Faq.jsx'
import Footer from './Footer.jsx'

export default function DeferredContent({ pendingTarget, onTargetHandled }) {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()

      if (pendingTarget) {
        scrollToId(pendingTarget)
        onTargetHandled()
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [onTargetHandled, pendingTarget])

  return (
    <>
      <Shock />
      <Filter />
      <Method />
      <Products />
      <Offer />
      <Faq />
      <Footer />
    </>
  )
}
