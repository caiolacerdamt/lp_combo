import { useRef } from 'react'
import { gsap, SplitText, useGSAP, reduceMotion } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import CountUp from './CountUp.jsx'

const STATS = [
  {
    id: 'vagas',
    value: <CountUp to={6000} prefix="+" className="tabular-nums" />,
    label: 'vagas no último edital',
    pos: 'lg:absolute lg:-left-16 lg:top-10',
  },
  {
    id: 'salario',
    value: (
      <>
        R$ <CountUp to={6} className="tabular-nums" /> mil+
      </>
    ),
    label: 'salário com benefícios',
    pos: 'lg:absolute lg:-right-10 lg:top-1/3',
  },
  {
    id: 'chamados',
    value: <CountUp to={100} suffix="%" className="tabular-nums" />,
    label: 'dos aprovados foram chamados',
    pos: 'lg:absolute lg:-left-10 lg:bottom-24',
  },
  {
    id: 'projecao',
    value: <CountUp to={7200} prefix="até " className="tabular-nums" />,
    label: 'vagas projetadas para 2026',
    pos: 'lg:absolute lg:-right-14 lg:-bottom-6',
  },
]

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    (context, contextSafe) => {
      const el = root.current
      const q = gsap.utils.selector(el)

      if (reduceMotion()) {
        // modo calmo: só fade de opacidade, sem deslocamento nem loops
        gsap.from(
          [...q('.hero-title'), ...q('[data-fade]'), ...q('.hero-photo'), ...q('.stat-card')],
          { autoAlpha: 0, duration: 0.8, ease: 'power1.out', stagger: 0.08 },
        )
        return
      }

      gsap.set(q('.hero-title'), { autoAlpha: 0 })
      gsap.set(q('[data-fade]'), { autoAlpha: 0, y: 26 })
      gsap.set(q('.stat-card'), { autoAlpha: 0, y: 30 })
      gsap.set(q('.hero-photo'), { autoAlpha: 0, scale: 1.12 })

      const build = contextSafe(() => {
        const split = SplitText.create(q('.hero-title')[0], {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
        })

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.set(q('.hero-title'), { autoAlpha: 1 })
          .from(split.lines, { yPercent: 118, duration: 1.05, stagger: 0.09 })
          .to(q('[data-fade]'), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, '-=0.55')
          .to(
            q('.hero-photo'),
            { autoAlpha: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
            0.4,
          )
          .to(
            q('.stat-card'),
            { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.13 },
            '-=0.9',
          )
        // a flutuação contínua dos cards é CSS puro (compositor), no .stat-float
      })

      document.fonts.ready.then(build)

      // parallax leve da foto durante o scroll
      gsap.to(q('.hero-photo-wrap'), {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="topo" ref={root} className="relative overflow-hidden bg-noite">
      {/* fundo: folha de gabarito + brilho âmbar */}
      <div className="dot-sheet absolute inset-0" aria-hidden="true" />
      <div
        className="absolute top-0 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-ambar/[0.07] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-36 lg:pb-20">
        <div>
          <h1 className="hero-title headline text-[clamp(2.1rem,4.2vw,3.6rem)]">
            Uma das maiores oportunidades para{' '}
            <em className="text-ambar not-italic">mudar de vida</em> com nível médio pode estar
            começando agora.
          </h1>

          <div data-fade className="mt-10">
            <a
              href="#metodo-estudos"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('#metodo-estudos')
              }}
              className="btn-primary"
            >
              Quero começar minha preparação
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10m0 0L9 4m4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="relative lg:mr-6">
          <div className="hero-photo-wrap relative">
            <div className="hero-photo relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] lg:aspect-[4/5]">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/banco-480.webp 480w, /banco-768.webp 768w"
                  sizes="(min-width: 1024px) 440px, 92vw"
                />
                <img
                  src="/banco-768.webp"
                  alt="Fachada de um edifício do Banco do Brasil com palmeiras em frente"
                  width={768}
                  height={1216}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
              <div
                className="absolute inset-0 bg-gradient-to-t from-noite/55 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:mt-0 lg:contents">
            {STATS.map((stat) => (
              <div key={stat.id} className={`stat-card z-10 ${stat.pos}`}>
                <div className="stat-float rounded-2xl border border-neblina/16 bg-painel/95 px-5 py-4 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)]">
                  <p className="font-display text-2xl font-extrabold text-ambar [font-stretch:116%]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-neblina">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* o restante da copy, centralizado abaixo do grid */}
      <div className="relative mx-auto max-w-3xl space-y-5 px-5 pb-16 text-center lg:pb-20">
        <p data-fade className="leading-relaxed text-neblina">
          O último concurso do Banco do Brasil abriu uma das maiores oportunidades para quem
          busca mudança de vida, estabilidade financeira, salário acima dos R$ 6 mil com
          benefícios e uma das melhores possibilidades de progressão de carreira do país.
        </p>
        <p data-fade className="text-xl font-semibold text-papel">
          Foram mais de 6 mil vagas para nível médio.
        </p>
        <p data-fade className="leading-relaxed text-neblina">
          E o detalhe mais importante:{' '}
          <span className="font-semibold text-papel">todos os aprovados foram chamados</span>,
          inclusive quem estava no cadastro de reserva.
        </p>
        <p data-fade className="text-lg leading-relaxed font-medium text-papel">
          Agora, um novo concurso do Banco do Brasil é aguardado para 2026, com projeções
          indicando a possibilidade de{' '}
          <span className="font-bold text-ambar">até 7.200 vagas previstas</span> para nível
          médio.
        </p>
      </div>

      {/* indicação visual de scroll (sem texto) */}
      <div data-fade className="relative hidden justify-center pb-9 lg:flex" aria-hidden="true">
        <div className="flex flex-col items-center gap-2.5">
          <span className="scroll-mouse">
            <span className="scroll-dot" />
          </span>
          <svg viewBox="0 0 16 8" className="scroll-chevron h-2 w-4 text-neblina/50" fill="none">
            <path
              d="m2 1.5 6 5 6-5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
