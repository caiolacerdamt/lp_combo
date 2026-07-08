import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduceMotion } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'

const LINKS = [
  { label: 'A oportunidade', target: '#topo' },
  { label: 'O método', target: '#metodo' },
  { label: 'O combo', target: '#combo' },
]

function LogoMark() {
  return (
    <img
      src="/logo-passou.png"
      alt="Passou Concursos"
      className="h-9 w-9 shrink-0"
      width="36"
      height="36"
      loading="eager"
      decoding="async"
    />
  )
}

export default function Navbar() {
  const root = useRef(null)

  useGSAP(
    () => {
      const el = root.current

      if (!reduceMotion()) {
        // some ao rolar para baixo, volta ao rolar para cima (só no modo completo)
        const showAnim = gsap
          .from(el, { yPercent: -100, paused: true, duration: 0.32, ease: 'power2.out' })
          .progress(1)

        ScrollTrigger.create({
          start: 'top -120',
          end: 'max',
          onUpdate: (self) => {
            if (self.direction === -1) showAnim.play()
            else showAnim.reverse()
          },
        })
      }

      // fundo sólido ao rolar: é legibilidade, não movimento — roda nos dois modos
      ScrollTrigger.create({
        start: 'top -60',
        end: 'max',
        onToggle: (self) => el.classList.toggle('nav-solid', self.isActive),
      })
    },
    { scope: root },
  )

  const go = (e, target) => {
    e.preventDefault()
    scrollToId(target)
  }

  return (
    <header
      ref={root}
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-300 [&.nav-solid]:bg-noite/85 [&.nav-solid]:shadow-[0_1px_0_rgb(147_163_186/0.12)] [&.nav-solid]:backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#topo" onClick={(e) => go(e, '#topo')} className="flex items-center gap-3">
          <LogoMark />
          <span className="leading-tight">
            <span className="block font-display text-[0.95rem] font-bold tracking-tight [font-stretch:112%]">
              Combo Banco do Brasil
            </span>
            <span className="block text-[0.62rem] tracking-[0.14em] text-neblina uppercase">
              Preparação independente
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.target}
              href={link.target}
              onClick={(e) => go(e, link.target)}
              className="text-sm font-medium text-neblina transition-colors hover:text-papel"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#oferta"
            onClick={(e) => go(e, '#oferta')}
            className="btn-primary !px-5 !py-2.5 !text-sm"
          >
            Garantir acesso
          </a>
        </div>
      </nav>
    </header>
  )
}
