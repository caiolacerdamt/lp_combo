import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

/**
 * Modo de movimento:
 * - 'full': experiência completa (pin, scrub, parallax, loops)
 * - 'calm': só fades de opacidade e contadores — usado quando o sistema pede
 *   "reduzir movimento" (no Windows, "Mostrar animações" desligado cai aqui)
 * Override para teste: ?motion=full ou ?motion=calm na URL.
 */
export const motionMode = () => {
  const override = new URLSearchParams(window.location.search).get('motion')
  if (override === 'full' || override === 'calm') return override
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'calm' : 'full'
}

export const reduceMotion = () => motionMode() === 'calm'

export { gsap, ScrollTrigger, SplitText, useGSAP }
