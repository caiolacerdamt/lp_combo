import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduceMotion } from '../lib/gsap'
import { PRICE, PRICE_ANCHOR } from '../config'

const OFFER_CHECKOUT_URL = 'https://pay.cakto.com.br/8pjthx9_970309'

function MiniPlanilha() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-neblina/20 bg-white text-tinta shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)]">
      <p className="bg-tinta px-3 py-2 text-center text-sm font-bold text-papel">
        Painel de Evolução
      </p>
      <div className="grid grid-cols-2 gap-px bg-tinta/10 p-px text-[0.7rem]">
        <span className="bg-[#e9eef8] px-2 py-1.5 text-center font-bold">Horas estudadas</span>
        <span className="bg-[#e9eef8] px-2 py-1.5 text-center font-bold">Taxa de acerto</span>
        <span className="bg-ambar/15 px-2 py-1.5 text-center font-bold tabular-nums">63,5</span>
        <span className="bg-ambar/15 px-2 py-1.5 text-center font-bold tabular-nums">74%</span>
        <span className="bg-[#e9eef8] px-2 py-1.5 text-center font-bold">Matéria mais fraca</span>
        <span className="bg-[#e9eef8] px-2 py-1.5 text-center font-bold">Revisões pendentes</span>
        <span className="bg-ambar/15 px-2 py-1.5 text-center font-bold">Língua Inglesa</span>
        <span className="bg-ambar/15 px-2 py-1.5 text-center font-bold tabular-nums">3</span>
      </div>
      <p className="bg-[#dff0e4] px-3 py-1.5 text-center text-[0.65rem] font-bold text-tinta/80">
        Mapa de Fraquezas · atualizado automaticamente
      </p>
    </div>
  )
}

function MiniDecorex() {
  return (
    <div className="relative h-[190px] w-full max-w-sm">
      <div
        className="absolute inset-x-6 top-7 h-[150px] rotate-[5deg] rounded-2xl border border-neblina/15 bg-papel shadow-lg"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-3 top-3 h-[150px] -rotate-[3deg] rounded-2xl border border-neblina/15 bg-papel shadow-lg"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 flex h-[160px] flex-col justify-between rounded-2xl bg-tinta p-5 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)]">
        <span className="flex items-center justify-between font-mono text-[0.6rem] tracking-[0.18em] text-neblina uppercase">
          <span>Decorex · Cartão 012</span>
          <span className="text-ambar">Português</span>
        </span>
        <span className="font-display text-lg leading-snug font-bold text-papel [font-stretch:112%]">
          “Atendimento das 9h __ 18h.” Com crase ou sem?
        </span>
        <span className="font-mono text-[0.6rem] tracking-[0.14em] text-ambar uppercase">
          Resposta no verso
        </span>
      </div>
    </div>
  )
}

function MiniWhats() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-neblina/20 bg-breu shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)]">
      <div className="flex items-center gap-2.5 border-b border-neblina/15 bg-painel px-4 py-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-verde/60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-verde" />
        </span>
        <p className="text-sm font-semibold text-papel">Comunidade · Combo BB</p>
      </div>
      <div className="space-y-2.5 p-4 text-[0.8rem] leading-snug">
        <p className="w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-painel px-3 py-2 text-neblina">
          Alguma novidade do edital? 👀
        </p>
        <p className="w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-painel px-3 py-2 text-papel">
          📢 Projeção atualizada: <span className="font-bold text-ambar">até 7.200 vagas</span>{' '}
          previstas para 2026
        </p>
        <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-verde/15 px-3 py-2 text-papel">
          Edital saiu? <span className="font-semibold text-verde">Você é avisado aqui primeiro.</span>
        </p>
      </div>
    </div>
  )
}

const FEEDBACK_ROWS = [
  {
    dir: 'left',
    duration: 46,
    items: [
      {
        src: '/feedback2.jpeg',
        ratio: '1206/643',
        tilt: -2,
        alt: 'Comentário de aluno: "o melhor material que eu já vi até hoje", com elogio aos bônus incluídos',
      },
      {
        src: '/feedback5.jpeg',
        ratio: '1206/425',
        tilt: 1.4,
        alt: 'Comentário de aluno: "sem dúvidas é a melhor plataforma do Brasil"',
      },
      {
        src: '/feedback7.jpeg',
        ratio: '1206/522',
        tilt: -1.2,
        alt: 'Comentário de aluno recomendando a apostila pela didática e pelo atendimento',
      },
      {
        src: '/feedback3.jpeg',
        ratio: '1206/397',
        tilt: 2,
        alt: 'Comentário de aluno elogiando os métodos de estudo extras incluídos no combo',
      },
    ],
  },
  {
    dir: 'right',
    duration: 40,
    items: [
      {
        src: '/feedback1.jpeg',
        ratio: '1206/789',
        tilt: 1,
        alt: 'Mensagem de aluno no WhatsApp elogiando as questões comentadas da apostila',
      },
      {
        src: '/feedback4.jpeg',
        ratio: '1206/396',
        tilt: -1.6,
        alt: 'Comentário de aluno: "comprei a apostila, excelente, muito fácil de entender"',
      },
      {
        src: '/feedback8.jpeg',
        ratio: '1206/403',
        tilt: 1.8,
        alt: 'Comentário de aluno: "adorei os métodos de estudo e atendimento, equipe sensacional"',
      },
      {
        src: '/feedback6.jpeg',
        ratio: '1206/492',
        tilt: -2,
        alt: 'Comentário de aluno elogiando a qualidade do material e do atendimento',
      },
    ],
  },
]

function FeedbackCard({ src, ratio, tilt, alt }) {
  const [width, height] = ratio.split('/').map(Number)

  return (
    <div
      className="feedback-card w-[240px] shrink-0 overflow-hidden rounded-2xl border border-neblina/15 bg-tinta shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)] sm:w-[300px]"
      style={{ aspectRatio: ratio, transform: `rotate(${tilt}deg)` }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  )
}

function FeedbackRow({ dir, duration, items }) {
  const doubled = [...items, ...items]
  return (
    <div className="feedback-row">
      <div
        className={`feedback-track items-start gap-5 py-3 ${dir === 'left' ? 'feedback-track-left' : 'feedback-track-right'}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {doubled.map((item, i) => (
          <FeedbackCard key={`${item.src}-${i}`} {...item} />
        ))}
      </div>
    </div>
  )
}

const ENTREGAS = [
  {
    title: 'Sistema de Acompanhamento de Estudos',
    lead: 'Para organizar sua rotina e aplicar estratégias usadas por aprovados.',
    desc: 'Você registra o dia em poucos minutos e a planilha calcula o resto: horas, questões, taxa de acerto e onde colocar mais energia.',
    bullets: [
      'Painel de Evolução automático',
      'Mapa de Fraquezas por matéria',
      'Metas semanais e registro de constância',
    ],
    visual: <MiniPlanilha />,
  },
  {
    title: 'Estudo completo e direcionado',
    lead: 'Construído com base no último edital, nas provas anteriores e no perfil real da banca.',
    desc: 'Da teoria à revisão final, tudo na ordem que rende mais pontos — sem assunto de enchimento.',
    bullets: [
      'Todas as matérias da prova, por prioridade',
      'Teoria direta ao ponto + questões comentadas',
      'Plano de estudos e revisão final',
    ],
    visual: (
      <img
        src="/capa-apostila-nobg.webp"
        alt="Apostila Completa Banco do Brasil"
        width={390}
        height={640}
        loading="lazy"
        decoding="async"
        className="w-[210px] drop-shadow-[0_30px_36px_rgb(0_0_0/0.5)] sm:w-[240px]"
      />
    ),
  },
  {
    title: 'Decorex',
    lead: 'Para revisar os pontos mais importantes, ficar afiado nas pegadinhas e não perder pontos no que realmente importa: a prova.',
    desc: 'Revisão estratégica em formato de cartões: você vê o padrão da banca antes de cair nele.',
    bullets: [
      'Pegadinhas mapeadas das provas anteriores',
      'Padrões de cobrança da banca',
      'Cartões de memorização rápida',
    ],
    visual: <MiniDecorex />,
  },
  {
    title: 'Comunidade no WhatsApp',
    lead: 'Para acompanhar atualizações, novidades e ser avisado quando o edital sair.',
    desc: 'Você não espera o edital sozinho: as novidades da preparação chegam direto no seu celular.',
    bullets: [
      'Aviso em primeira mão quando o edital sair',
      'Atualizações de projeções e cronograma',
      'Acompanhamento até o dia da prova',
    ],
    visual: <MiniWhats />,
  },
]

export default function Offer() {
  const root = useRef(null)
  const boxRef = useRef(null)
  const ctaRef = useRef(null)
  const timerRef = useRef(null)

  useGSAP(
    () => {
      const el = root.current
      const q = gsap.utils.selector(el)

      // timer: começa a contar quando o usuário chega na oferta (nos dois modos)
      const renderTimer = (s) => {
        timerRef.current.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
      }
      let intervalId = null
      ScrollTrigger.create({
        trigger: timerRef.current,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          let restam = 180
          renderTimer(restam)
          intervalId = setInterval(() => {
            restam = Math.max(0, restam - 1)
            renderTimer(restam)
            if (restam === 0) clearInterval(intervalId)
          }, 1000)
        },
      })

      if (reduceMotion()) {
        gsap.from([...q('.ent-row'), q('.proof-reveal')[0], boxRef.current], {
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.15,
          scrollTrigger: { trigger: q('.ent-row')[0], start: 'top 80%', once: true },
        })
        return () => intervalId && clearInterval(intervalId)
      }

      gsap.from(q('.offer-reveal'), {
        autoAlpha: 0,
        y: 34,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      })

      // cada entrega desliza do seu lado
      q('.ent-row').forEach((row, i) => {
        gsap.from(row.children, {
          autoAlpha: 0,
          x: (j) => (i % 2 === 0 ? 1 : -1) * (j === 0 ? -36 : 36),
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: row, start: 'top 75%', once: true },
        })
      })

      gsap.from(q('.proof-reveal'), {
        autoAlpha: 0,
        y: 30,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: q('.proof-reveal')[0], start: 'top 78%', once: true },
      })

      const tl = gsap.timeline({
        scrollTrigger: { trigger: boxRef.current, start: 'top 75%', once: true },
        defaults: { ease: 'power3.out' },
      })

      tl.from(boxRef.current, { autoAlpha: 0, y: 40, duration: 0.7 })
        .from(q('.offer-fecho'), { autoAlpha: 0, y: 14, duration: 0.5 })
        .from(q('.price-old'), { autoAlpha: 0, scale: 0.9, duration: 0.45 })
        .from(q('.price-strike'), {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.35,
        })
        .from(q('.price-new'), { autoAlpha: 0, scale: 0.85, duration: 0.55, ease: 'back.out(2)' })
        .from(q('.offer-timer'), { autoAlpha: 0, y: 10, duration: 0.4 })
        .from(q('.offer-ctas'), { autoAlpha: 0, y: 18, duration: 0.5 })
        .from(q('.offer-mobile-guarantee'), { autoAlpha: 0, y: 10, duration: 0.35 })
        .call(() => {
          gsap.to(ctaRef.current, {
            scale: 1.025,
            duration: 1.15,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })
        })

      return () => intervalId && clearInterval(intervalId)
    },
    { scope: root },
  )

  return (
    <section id="oferta" ref={root} className="relative overflow-hidden bg-noite">
      <div className="dot-sheet absolute inset-0" aria-hidden="true" />
      <div
        className="absolute bottom-[-18rem] left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-ambar/[0.08] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-24 pb-10 sm:pb-24 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="offer-reveal headline text-[clamp(1.9rem,4vw,3.1rem)]">
            Hoje, você tem a oportunidade de sair na frente e começar a construir a sua{' '}
            <span className="text-ambar">estabilidade financeira</span> antes da maioria.
          </h2>
          <p className="offer-reveal mt-6 text-lg leading-relaxed text-neblina">
            Estamos falando de um concurso de nível médio, com remuneração que pode ultrapassar
            os R$ 6 mil, progressão de carreira e projeções que indicam a possibilidade de até
            7.200 vagas previstas para o próximo edital.
          </p>
          <p className="offer-reveal mt-4 text-lg leading-relaxed font-medium text-papel">
            Enquanto muitos candidatos ainda estão esperando o edital sair para começar, você
            pode iniciar agora com direção.
          </p>
          <p className="offer-reveal mt-10 font-display text-xl font-bold [font-stretch:112%]">
            Ao entrar no Combo Banco do Brasil do{' '}
            <span className="text-ambar">Passou Concursos</span>, você terá acesso a:
          </p>
        </div>

        {/* as 4 entregas, alternadas e destrinchadas */}
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-20">
          {ENTREGAS.map((entrega, i) => (
            <div
              key={entrega.title}
              className="ent-row grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <div
                className={`flex justify-center ${i % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}
              >
                {entrega.visual}
              </div>
              <div className={i % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}>
                <p className="eyebrow text-ambar">Entrega {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 font-display text-2xl font-bold [font-stretch:114%]">
                  {entrega.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed font-medium text-papel">
                  {entrega.lead}
                </p>
                <p className="mt-2 leading-relaxed text-neblina">{entrega.desc}</p>
                <ul className="mt-5 space-y-2.5">
                  {entrega.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-[0.95rem] text-papel/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ambar">
                        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
                          <path
                            d="M2.5 6.5 5 9l4.5-6"
                            stroke="#0b1524"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* mural de prova social: prints reais de alunos */}
        <div className="proof-reveal mt-20 lg:mt-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-ambar">Prova social</p>
            <h3 className="mt-2 font-display text-2xl font-bold [font-stretch:114%] sm:text-3xl">
              Não é só a gente que fala bem.
            </h3>
            <p className="mt-3 leading-relaxed text-neblina">
              Prints reais de alunos, sem cortes e sem atores — recebidos direto no WhatsApp e nos
              comentários do Instagram.
            </p>
          </div>
          <div className="mt-10 space-y-4">
            <FeedbackRow {...FEEDBACK_ROWS[0]} />
            <FeedbackRow {...FEEDBACK_ROWS[1]} />
          </div>
        </div>

        {/* fechamento: garantia, preço e CTA */}
        <div
          ref={boxRef}
          className="mx-auto mt-20 max-w-2xl overflow-hidden rounded-2xl border border-neblina/15 bg-painel text-center shadow-[0_50px_100px_-40px_rgb(0_0_0/0.8)]"
        >
          <div className="px-6 py-9 sm:px-10">
            <p className="offer-fecho text-lg leading-relaxed text-papel">
              Você está a um passo de iniciar a mudança da sua vida com{' '}
              <mark className="bg-verde px-1.5 font-bold text-tinta">7 dias de garantia</mark> ou
              seu dinheiro de volta.
            </p>

            <p className="mt-8 text-sm text-neblina">Tudo isso por apenas:</p>
            <p className="price-old relative mt-2 inline-block font-display text-[clamp(2.2rem,4.5vw,3.2rem)] leading-none font-black text-erro [font-stretch:118%]">
              De {PRICE_ANCHOR}
              <span
                className="price-strike absolute top-1/2 left-[-3%] h-[3px] w-[106%] bg-erro"
                aria-hidden="true"
              />
            </p>
            <p className="price-new mt-2 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none font-black text-verde [font-stretch:118%]">
              por {PRICE}
            </p>

            <p className="offer-timer mt-6 inline-flex items-center gap-2 rounded-full border border-erro/40 bg-erro/10 px-4 py-2 font-mono text-sm text-papel">
              <svg viewBox="0 0 16 16" className="h-4 w-4 text-erro" fill="none" aria-hidden="true">
                <circle cx="8" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 5.5v3l2 1.5M6 1.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Essa oferta se encerra em{' '}
              <span ref={timerRef} className="font-bold text-erro tabular-nums">
                03:00
              </span>
            </p>

            <div className="offer-ctas mt-7 flex flex-col items-center gap-3">
              <a
                ref={ctaRef}
                href={OFFER_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full max-w-md !py-4 !text-lg"
              >
                Garantir meu acesso agora
              </a>
              <a
                href={OFFER_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full max-w-md"
              >
                Começar antes do edital sair
              </a>
            </div>
          </div>
        </div>

        <div className="offer-mobile-guarantee mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-verde/25 bg-verde/10 px-3 py-2 text-xs font-bold tracking-[0.08em] text-verde uppercase sm:hidden">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M8 1.8 13 3.7v3.8c0 3.1-2 5.2-5 6.7-3-1.5-5-3.6-5-6.7V3.7L8 1.8Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="m5.6 8 1.6 1.6 3.3-3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          7 dias de garantia
        </div>
      </div>
    </section>
  )
}
