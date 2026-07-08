import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduceMotion } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { PRICE } from '../config'

export default function MobileCta() {
  const root = useRef(null)

  useGSAP(
    () => {
      const el = root.current
      const calm = reduceMotion()

      // no modo calmo a barra apenas surge/some por opacidade, já posicionada
      if (calm) gsap.set(el, { yPercent: -100, autoAlpha: 0 })

      const show = calm
        ? gsap.to(el, { autoAlpha: 1, duration: 0.25, paused: true })
        : gsap.to(el, { yPercent: -100, duration: 0.35, ease: 'power2.out', paused: true })

      // aparece depois do hero, some quando a oferta/rodapé está na tela
      // (querySelector global: o scope do useGSAP limitaria seletores string a este componente)
      ScrollTrigger.create({
        trigger: document.querySelector('#realidade'),
        start: 'top 75%',
        endTrigger: document.querySelector('#oferta'),
        end: 'top 60%',
        onToggle: (self) => (self.isActive ? show.play() : show.reverse()),
      })
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="fixed inset-x-0 top-full z-40 border-t border-neblina/15 bg-noite/95 px-4 pt-3 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="leading-tight">
          <span className="block text-[0.65rem] tracking-wide text-neblina uppercase">
            Combo completo
          </span>
          <span className="font-display text-lg font-bold text-ambar [font-stretch:112%]">
            {PRICE}
          </span>
        </div>
        <a
          href="#oferta"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('#oferta')
          }}
          className="btn-primary !px-6 !py-3 !text-sm"
        >
          Garantir acesso
        </a>
      </div>
    </div>
  )
}
