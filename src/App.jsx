import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, reduceMotion, motionMode } from './lib/gsap'
import { setLenis } from './lib/scroll'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

const DeferredContent = lazy(() => import('./components/DeferredContent.jsx'))
const DEFERRED_CONTENT_EVENT = 'deferred-content:activate'

function DeferredSections() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [pendingTarget, setPendingTarget] = useState(null)

  const enable = useCallback((target) => {
    if (target) setPendingTarget(target)
    setIsEnabled(true)
  }, [])

  useEffect(() => {
    const onActivate = (event) => enable(event.detail)
    window.addEventListener(DEFERRED_CONTENT_EVENT, onActivate)

    let firstFrame
    let secondFrame
    let idleCallback
    let timeout

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if ('requestIdleCallback' in window) {
          idleCallback = window.requestIdleCallback(() => enable())
        } else {
          timeout = window.setTimeout(() => enable(), 0)
        }
      })
    })

    return () => {
      window.removeEventListener(DEFERRED_CONTENT_EVENT, onActivate)
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
      if (idleCallback) window.cancelIdleCallback(idleCallback)
      window.clearTimeout(timeout)
    }
  }, [enable])

  if (!isEnabled) return null

  return (
    <Suspense fallback={null}>
      <DeferredContent pendingTarget={pendingTarget} onTargetHandled={() => setPendingTarget(null)} />
    </Suspense>
  )
}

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
        <DeferredSections />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
