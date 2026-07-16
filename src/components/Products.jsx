import { useRef, useState } from 'react'
import { gsap, useGSAP, reduceMotion } from '../lib/gsap'

const MATERIAS = [
  { nome: 'Conhecimentos bancários', peso: 0.92, tag: 'prioridade alta' },
  { nome: 'Língua portuguesa', peso: 0.84, tag: 'prioridade alta' },
  { nome: 'Matemática financeira', peso: 0.78, tag: 'prioridade alta' },
  { nome: 'Redação', peso: 0.7, tag: 'prioridade alta' },
  { nome: 'Vendas e Negociação', peso: 0.66, tag: 'prioridade alta' },
  { nome: 'Conhecimentos em informática', peso: 0.62, tag: 'prioridade média' },
  { nome: 'Atualidades do mercado financeiro', peso: 0.54, tag: 'prioridade média' },
  { nome: 'Língua inglesa', peso: 0.45, tag: 'prioridade média' },
]

const CARDS = [
  {
    id: '012',
    tema: 'Português',
    frente: '“Atendimento das 9h __ 18h.” Com crase ou sem?',
    resposta: 'às 18h',
    obs: 'No par “das … às”, se o início leva artigo (das 9h), o fim também leva. A banca adora esconder a crase em horários.',
  },
  {
    id: '027',
    tema: 'Bacen',
    frente: 'O Copom se reúne a cada quantos dias?',
    resposta: '45 dias',
    obs: 'A banca adora trocar prazos entre Selic, CDI e Copom. O Decorex marca a pegadinha antes de você cair nela.',
  },
]

export default function Products() {
  const root = useRef(null)
  const flipRef = useRef(null)
  const flipped = useRef(false)
  const [cardIdx, setCardIdx] = useState(0)
  const card = CARDS[cardIdx]

  useGSAP(
    (context, contextSafe) => {
      const flipBtn = flipRef.current.closest('button')
      const calm = reduceMotion()

      // virar no clique funciona nos dois modos (ação iniciada pelo usuário);
      // ao desvirar, o deck avança para o próximo cartão no meio do giro
      // convite ao clique: o cartão dá uma "espiadinha" de tempos em tempos até a 1ª interação
      let nudge = null
      if (!calm) {
        // pausado: só começa depois que a demonstração automática termina
        nudge = gsap
          .timeline({ repeat: -1, repeatDelay: 3.2, paused: true })
          .to(flipRef.current, { rotationY: -14, duration: 0.3, ease: 'power2.out' })
          .to(flipRef.current, { rotationY: 0, duration: 0.5, ease: 'back.out(2.5)' })
      }

      const onFlip = contextSafe(() => {
        if (nudge) {
          nudge.kill()
          nudge = null
          gsap.set(flipRef.current, { rotationY: 0 })
        }
        if (!flipped.current) {
          flipped.current = true
          gsap.to(flipRef.current, { rotationY: 180, duration: 0.7, ease: 'power3.inOut' })
        } else {
          flipped.current = false
          gsap.to(flipRef.current, { rotationY: 0, duration: 0.7, ease: 'power3.inOut' })
          gsap.delayedCall(0.3, () => setCardIdx((i) => (i + 1) % CARDS.length))
        }
      })
      flipBtn.addEventListener('click', onFlip)

      if (!calm) {
        const el = root.current
        const q = gsap.utils.selector(el)

        gsap.utils.toArray('.prod-block', el).forEach((block) => {
          gsap.from(block.querySelectorAll('.prod-reveal'), {
            autoAlpha: 0,
            y: 38,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: block, start: 'top 72%', once: true },
          })
        })

        // barras de prioridade
        gsap.from(q('.peso-fill'), {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: q('.peso-list')[0], start: 'top 80%', once: true },
        })

        // demonstração: o cartão vira sozinho uma vez ao entrar na tela
        gsap.timeline({
          scrollTrigger: { trigger: flipRef.current, start: 'top 70%', once: true },
          onComplete: () => nudge && nudge.play(),
        })
          .to(flipRef.current, { rotationY: 180, duration: 0.9, ease: 'power3.inOut', delay: 0.6 })
          .to(flipRef.current, { rotationY: 0, duration: 0.9, ease: 'power3.inOut', delay: 1.6 })
      }

      return () => flipBtn.removeEventListener('click', onFlip)
    },
    { scope: root },
  )

  return (
    <section id="combo" ref={root} className="relative bg-papel text-tinta">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:py-32">
        <div className="prod-block mx-auto max-w-3xl text-center">
          <h2 className="prod-reveal headline text-[clamp(1.9rem,4vw,3.1rem)]">
            Depois de entender <span className="text-tinta/55">como</span> estudar, você vai
            receber{' '}
            <span className="underline decoration-ambar decoration-4 underline-offset-8">
              o conteúdo certo
            </span>{' '}
            para aplicar esse método.
          </h2>
          <p className="prod-reveal mt-6 text-lg leading-relaxed text-tinta/70">
            A nossa apostila foi construída com base no último edital do Banco do Brasil,
            analisando os conteúdos cobrados, o perfil da banca e os temas que realmente
            apareceram nas provas anteriores.
          </p>
        </div>

        {/* Produto 1 — Apostila Direcionada */}
        <div className="prod-block mt-16 grid gap-12 lg:mt-24 lg:grid-cols-2 lg:gap-16">
          <div className="prod-reveal flex h-full items-center justify-center self-stretch">
            <img
              src="/capa-apostila-nobg.webp"
              alt="Apostila Completa Banco do Brasil — Escriturário / Agente Comercial, edição 2026/2027"
              width={390}
              height={640}
              loading="lazy"
              decoding="async"
              className="gentle-float w-[280px] drop-shadow-[0_36px_44px_rgb(11_21_36/0.4)] sm:w-[340px]"
            />
          </div>

          <div>
            <p className="prod-reveal eyebrow text-tinta/50">Produto 01</p>
            <h3 className="prod-reveal headline mt-3 text-3xl">Apostila Direcionada</h3>
            <div className="prod-reveal mt-4 max-w-lg space-y-4 leading-relaxed text-tinta/70">
              <p>
                Em vez de um material genérico, cheio de excesso e difícil de terminar, você terá
                um estudo completo, organizado e direcionado para aquilo que mais importa:{' '}
                <span className="font-semibold text-tinta">pontuar na prova.</span>
              </p>
              <p>
                Cada conteúdo foi pensado para ajudar você a estudar com foco, entender o que
                costuma ser cobrado e evitar perder tempo com assuntos que não movem sua nota.
              </p>
            </div>
            <div className="peso-list prod-reveal mt-8 space-y-4">
              {MATERIAS.map((m) => (
                <div key={m.nome}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-semibold">{m.nome}</p>
                    <p className="font-mono text-[0.6rem] tracking-[0.14em] text-tinta/45 uppercase">
                      {m.tag}
                    </p>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-tinta/10">
                    <span
                      className="peso-fill block h-full rounded-full bg-ambar"
                      style={{ width: `${m.peso * 100}%` }}
                    />
                  </div>
                </div>
              ))}
              <p className="pt-1 font-mono text-[0.62rem] tracking-[0.14em] text-tinta/40 uppercase">
                Ordem de prioridade dentro da apostila
              </p>
            </div>
          </div>
        </div>

        {/* Produto 2 — Decorex */}
        <div className="prod-block mt-24 grid items-center gap-12 lg:mt-32 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="prod-reveal eyebrow text-tinta/50">Produto 02</p>
            <h3 className="prod-reveal headline mt-3 text-3xl">Decorex</h3>
            <div className="prod-reveal mt-4 max-w-lg space-y-4 leading-relaxed text-tinta/70">
              <p>
                E junto com a apostila, você também recebe o Decorex: um material de revisão
                estratégica para deixar você mais afiado nas{' '}
                <span className="font-semibold text-tinta">
                  pegadinhas, padrões de cobrança e questões
                </span>{' '}
                que a banca costuma explorar.
              </p>
            </div>
            <p className="prod-reveal mt-6 max-w-lg border-l-2 border-ambar pl-4 text-lg leading-relaxed font-medium text-tinta">
              Assim, você não apenas estuda a teoria. Você aprende a reconhecer como aquele
              conteúdo aparece na prova.
            </p>
          </div>

          <div className="prod-reveal order-1 flex justify-center lg:order-2">
            <div className="relative h-[240px] w-[290px] sm:w-[320px]">
              <div
                className="absolute inset-x-3 top-8 h-[180px] rotate-[5deg] rounded-2xl border border-tinta/10 bg-white shadow-lg"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-1 top-4 h-[180px] -rotate-[4deg] rounded-2xl border border-tinta/10 bg-white shadow-lg"
                aria-hidden="true"
              />
              <button
                type="button"
                aria-label="Virar cartão de revisão Decorex"
                className="absolute inset-x-0 top-0 mx-auto h-[190px] w-full cursor-pointer [perspective:1000px]"
              >
                <span
                  ref={flipRef}
                  className="relative block h-full w-full [transform-style:preserve-3d]"
                >
                  <span className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-tinta p-6 text-left text-papel shadow-[0_24px_50px_-20px_rgb(11_21_36/0.5)] [backface-visibility:hidden]">
                    <span className="flex items-center justify-between font-mono text-[0.6rem] tracking-[0.18em] text-neblina uppercase">
                      <span>Decorex · Cartão {card.id}</span>
                      <span className="text-ambar">{card.tema}</span>
                    </span>
                    <span className="font-display text-xl leading-snug font-bold [font-stretch:112%]">
                      {card.frente}
                    </span>
                    <span className="flex items-center gap-2 self-start rounded-full bg-ambar px-3 py-1.5 font-mono text-[0.62rem] font-semibold tracking-[0.14em] text-tinta uppercase">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tinta/60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-tinta" />
                      </span>
                      Toque para ver a resposta
                    </span>
                  </span>
                  <span className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-ambar p-6 text-left text-tinta shadow-[0_24px_50px_-20px_rgb(11_21_36/0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="font-mono text-[0.6rem] tracking-[0.18em] uppercase">
                      Resposta
                    </span>
                    <span className="font-display text-4xl font-black [font-stretch:118%]">
                      {card.resposta}
                    </span>
                    <span className="text-xs leading-relaxed font-medium">{card.obs}</span>
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
