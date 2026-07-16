import { useRef } from 'react'
import { gsap, useGSAP, reduceMotion } from '../lib/gsap'

const HALL_IMG = '/sala-prova-768.webp'

// sala com 10 candidatos; estes 5 vão embora (47,6% ≈ metade)
const SAEM = new Set([1, 3, 4, 6, 8])

function Carteira({ sai }) {
  return (
    <div className="cand relative" data-sai={sai ? '1' : '0'}>
      <svg viewBox="0 0 44 54" className="w-full" aria-hidden="true">
        <g className="aluno" fill="#93a3ba">
          <circle cx="22" cy="11" r="7" />
          <path d="M8 33c1.5-9 8-13 14-13s12.5 4 14 13v3H8z" />
        </g>
        <g fill="#5f7189" opacity="0.55">
          <rect x="4" y="38" width="36" height="4.5" rx="2" />
          <rect x="7" y="42.5" width="3" height="10" rx="1.5" />
          <rect x="34" y="42.5" width="3" height="10" rx="1.5" />
        </g>
      </svg>
      {sai && (
        <span className="faltou absolute top-1/4 left-1/2 -translate-x-1/2 -rotate-8 rounded border-[1.5px] border-erro px-1.5 py-0.5 font-mono text-[0.55rem] font-bold tracking-[0.12em] text-erro uppercase">
          Faltou
        </span>
      )}
    </div>
  )
}

export default function Shock() {
  const root = useRef(null)
  const pctRef = useRef(null)

  useGSAP(
    () => {
      const el = root.current
      const q = gsap.utils.selector(el)
      const calm = reduceMotion()
      const renderPct = (v) => {
        pctRef.current.textContent =
          v.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%'
      }

      renderPct(0)

      if (!calm) {
        gsap.from(q('.shock-reveal'), {
          autoAlpha: 0,
          y: 34,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 70%', once: true },
        })
      }

      // a cena roda sozinha quando entra na tela — nada de scrub
      const saem = q('[data-sai="1"] .aluno')
      const ficam = q('[data-sai="0"] .aluno')
      const state = { v: 0 }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: q('.sala')[0], start: 'top 72%', once: true },
        defaults: { ease: 'power2.out' },
      })

      // os carimbos de FALTOU nascem invisíveis e batem na carteira quando o candidato some
      gsap.set(q('.faltou'), { autoAlpha: 0, scale: 2.2 })

      tl.from(q('.cand'), {
        autoAlpha: 0,
        y: calm ? 0 : 10,
        duration: 0.45,
        stagger: 0.07,
      })
        .addLabel('saida', '+=0.6')
        .to(
          saem,
          {
            autoAlpha: 0,
            y: calm ? 0 : -12,
            duration: 0.5,
            ease: 'power2.in',
            stagger: 0.38,
          },
          'saida',
        )
        .to(
          q('.faltou'),
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.3,
            ease: 'power3.in',
            stagger: 0.38,
          },
          'saida+=0.42',
        )
        .to(
          state,
          {
            v: 47.6,
            duration: 0.5 + 0.38 * 4,
            ease: 'none',
            onUpdate: () => renderPct(state.v),
          },
          'saida',
        )
        .to(ficam, { fill: '#ffc42e', duration: 0.6, stagger: 0.08 }, '>-0.1')
        .fromTo(
          q('.sala-legenda'),
          { autoAlpha: 0, y: calm ? 0 : 12 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          '<',
        )
    },
    { scope: root },
  )

  return (
    <section id="realidade" ref={root} className="relative bg-breu">
      <div className="relative overflow-hidden">
        {/* sala de prova vazia ao fundo */}
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={HALL_IMG}
            alt=""
            srcSet="/sala-prova-480.webp 480w, /sala-prova-768.webp 768w"
            sizes="100vw"
            width={768}
            height={1152}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-25 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-breu via-breu/88 to-breu/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-breu via-transparent to-breu" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-32">
          <div>
            <h2 className="shock-reveal headline text-[clamp(1.8rem,3.8vw,3rem)]">
              E o mais impressionante é que quase <span className="text-ambar">METADE</span> dos
              inscritos nem compareceu para fazer a prova: o concurso teve{' '}
              <span className="text-ambar">47,6% de abstenção</span>.
            </h2>
            <p className="shock-reveal mt-8 border-l-2 border-ambar pl-5 text-xl leading-relaxed font-medium text-papel">
              Ou seja, antes mesmo da primeira questão, quase metade da concorrência já tinha
              ficado pelo caminho.
            </p>
          </div>

          <div className="shock-reveal">
            <div className="glass-card p-6 sm:p-8">
              <p className="eyebrow text-neblina">Sala 12 · Dia da prova</p>
              <p
                ref={pctRef}
                className="mt-2 font-display text-[clamp(3.2rem,7vw,5.5rem)] leading-none font-black text-papel tabular-nums [font-stretch:120%]"
              >
                0,0%
              </p>
              <p className="mt-1 text-sm text-neblina">de abstenção no último concurso</p>

              <div
                className="sala mt-7 grid grid-cols-5 gap-3 sm:gap-4"
                role="img"
                aria-label="Sala de prova com 10 carteiras: 5 candidatos desaparecem, representando os 47,6% que faltaram"
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <Carteira key={i} sai={SAEM.has(i)} />
                ))}
              </div>

              <p className="sala-legenda mt-6 border-t border-neblina/15 pt-5 text-center font-display text-xl font-bold text-papel [font-stretch:112%]">
                Quase <span className="text-ambar">5 em cada 10</span> nem apareceram.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
