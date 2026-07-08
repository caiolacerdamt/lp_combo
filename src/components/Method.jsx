import { Fragment, useRef } from 'react'
import { gsap, useGSAP, reduceMotion } from '../lib/gsap'

const STEPS = [
  { title: 'O que estudar', desc: 'A trilha exata de matérias, na ordem que rende mais pontos.' },
  { title: 'Quando estudar', desc: 'Blocos que cabem na sua semana real, mesmo com 1h por dia.' },
  { title: 'Como revisar', desc: 'Revisões em D+1, D+7 e D+30, marcadas antes de você esquecer.' },
  { title: 'Como medir a evolução', desc: 'Um painel simples: o que já está coberto, o que ainda falta.' },
  { title: 'Como manter constância', desc: 'Sequência visível dia após dia, até a véspera da prova.' },
]

const MATERIAS = [
  { nome: 'Língua Portuguesa', horas: '14,5', taxa: '81%', prio: 'Alta' },
  { nome: 'Conhecimentos Bancários', horas: '12,0', taxa: '74%', prio: 'Alta' },
  { nome: 'Matemática Financeira', horas: '9,5', taxa: '68%', prio: 'Alta' },
  { nome: 'Informática', horas: '7,0', taxa: '76%', prio: 'Média' },
  { nome: 'Língua Inglesa', horas: '4,5', taxa: '62%', prio: 'Média' },
]

function Num({ to, dec = 0, suffix = '', className = '' }) {
  return (
    <span data-num data-to={to} data-dec={dec} data-suffix={suffix} className={className}>
      {(0).toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) +
        suffix}
    </span>
  )
}

export default function Method() {
  const root = useRef(null)
  const pinRef = useRef(null)

  useGSAP(
    () => {
      const el = root.current
      const q = gsap.utils.selector(el)
      const steps = q('.step')
      const dots = q('.step-dot')

      gsap.set(steps, { opacity: 0.35 })

      if (!reduceMotion()) {
        gsap.from(q('.method-reveal'), {
          autoAlpha: 0,
          y: 34,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 70%', once: true },
        })
      }

      const activate = (tl, i, label) => {
        tl.to(steps[i], { opacity: 1, duration: 0.4 }, label).to(
          dots[i],
          { backgroundColor: '#ffc42e', color: '#0b1524', duration: 0.4 },
          label,
        )
      }

      const countTo = (tl, elNum, label, duration = 1) => {
        const to = parseFloat(elNum.dataset.to)
        const dec = parseInt(elNum.dataset.dec || '0', 10)
        const suffix = elNum.dataset.suffix || ''
        const st = { v: 0 }
        tl.to(
          st,
          {
            v: to,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
              elNum.textContent =
                st.v.toLocaleString('pt-BR', {
                  minimumFractionDigits: dec,
                  maximumFractionDigits: dec,
                }) + suffix
            },
          },
          label,
        )
      }

      const num = (id) => q(`[data-cell="${id}"] [data-num]`)[0]

      const buildFill = (config) => {
        const tl = gsap.timeline(config)

        // capítulo 1 — o que estudar: o resumo por matéria se preenche
        tl.addLabel('c1')
        activate(tl, 0, 'c1')
        tl.from(
          q('.mat-row'),
          { autoAlpha: 0, x: -14, duration: 0.4, stagger: 0.04 },
          'c1',
        ).from(
          q('.prio-chip'),
          { scale: 0, duration: 0.35, ease: 'back.out(2.2)', stagger: 0.12 },
          'c1+=0.25',
        )

        // capítulo 2 — quando estudar: dias e horas registrados
        tl.addLabel('c2', '+=0.4')
        activate(tl, 1, 'c2')
        countTo(tl, num('dias'), 'c2')
        countTo(tl, num('horas'), 'c2')

        // capítulo 3 — como revisar: revisões pendentes em evidência
        tl.addLabel('c3', '+=0.4')
        activate(tl, 2, 'c3')
        countTo(tl, num('revisoes'), 'c3', 0.6)
        tl.fromTo(
          q('[data-cell="revisoes"]'),
          { backgroundColor: 'rgba(255,196,46,0.15)' },
          { backgroundColor: 'rgba(255,196,46,0.55)', duration: 0.5, yoyo: true, repeat: 1 },
          'c3',
        )

        // capítulo 4 — evolução: questões e taxa de acerto
        tl.addLabel('c4', '+=0.4')
        activate(tl, 3, 'c4')
        countTo(tl, num('questoes'), 'c4', 1.2)
        countTo(tl, num('taxa'), 'c4', 1.2)

        // capítulo 5 — constância: dias concluídos + meta emocional
        tl.addLabel('c5', '+=0.4')
        activate(tl, 4, 'c5')
        countTo(tl, num('concluidos'), 'c5', 0.8)
        tl.fromTo(
          q('[data-cell="meta"]'),
          { backgroundColor: 'rgba(255,196,46,0.15)' },
          { backgroundColor: 'rgba(255,196,46,0.5)', duration: 0.6 },
          'c5+=0.2',
        )
        return tl
      }

      if (reduceMotion()) {
        buildFill({
          scrollTrigger: { trigger: q('.dash')[0], start: 'top 75%', once: true },
        })
        return
      }

      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px)', () => {
        buildFill({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: '+=2200',
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
          },
        })
      })

      mm.add('(max-width: 1023px)', () => {
        buildFill({
          scrollTrigger: { trigger: q('.dash')[0], start: 'top 70%', once: true },
        })
      })
    },
    { scope: root },
  )

  const cellLabel =
    'flex items-center justify-center bg-[#e9eef8] px-2 py-2 text-center font-body text-[0.68rem] font-bold text-tinta'
  const cellValue =
    'flex items-center justify-center bg-ambar/15 px-2 py-2 text-center font-body text-[0.8rem] font-bold text-tinta tabular-nums'

  return (
    <section id="metodo" ref={root} className="relative bg-noite">
      <div className="dot-sheet absolute inset-0" aria-hidden="true" />

      {/* texto centralizado, ocupando mais espaço lateral */}
      <div className="relative mx-auto max-w-4xl px-5 pt-24 text-center lg:pt-32">
        <p className="method-reveal text-lg text-neblina">
          E quando olhamos para os aprovados, uma coisa fica clara:
        </p>
        <h2 className="method-reveal headline mt-3 text-[clamp(1.9rem,4vw,3.1rem)]">
          saber estudar é <span className="text-ambar">o início de tudo.</span>
        </h2>
        <div className="method-reveal mx-auto mt-6 space-y-4 text-lg leading-relaxed text-neblina">
          <p>
            Muitos candidatos aprovados não tinham uma rotina perfeita. Alguns estudavam depois
            de dias exaustivos de trabalho, dentro do ônibus, no trânsito, no trem lotado ou com
            menos de{' '}
            <span className="font-bold text-ambar">1 hora livre por dia.</span>
          </p>
          <p>
            Mesmo assim, conseguiram ficar na frente de pessoas que acumulavam muitas horas de
            estudo, mas estudavam <span className="font-semibold text-papel">sem direção</span>.
          </p>
          <p className="text-neblina/70">Isso mostra uma verdade importante:</p>
        </div>
        <p className="method-reveal mx-auto mt-6 max-w-2xl font-display text-2xl leading-snug font-bold [font-stretch:112%] lg:text-3xl">
          não vence quem apenas estuda mais.{' '}
          <span className="text-ambar">Vence quem estuda melhor.</span>
        </p>
        <div className="method-reveal mx-auto mt-6 space-y-4 text-lg leading-relaxed text-neblina">
          <p>
            Exatamente por isso, antes mesmo de acessar o nosso conteúdo direcionado, você terá
            acesso a um{' '}
            <span className="font-semibold text-papel">Sistema de Acompanhamento de Estudos</span>
            , criado para organizar sua rotina e aplicar as técnicas reais que candidatos
            aprovados utilizam para evoluir com consistência.
          </p>
          <p className="font-semibold text-papel">
            Você não vai receber apenas conteúdos soltos.
          </p>
        </div>
      </div>

      <div id="metodo-estudos" ref={pinRef} className="relative flex min-h-screen items-center">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="method-reveal max-w-lg text-lg leading-relaxed text-papel">
              Você vai receber um <span className="font-semibold text-ambar">método</span> para
              saber como estudar, com mais de{' '}
              <span className="font-semibold text-ambar">
                10 técnicas de estudo validadas por aprovados
              </span>{' '}
              para entender qual se identifica melhor com o seu raciocínio e a sua rotina, além
              de aprender:
            </p>

            <ol className="method-reveal mt-8 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step.title} className="step flex items-start gap-4">
                  <span className="step-dot mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neblina/30 font-mono text-[0.65rem] font-semibold text-neblina">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold [font-stretch:112%]">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-neblina">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* réplica da planilha real: Painel de Evolução */}
          <div className="dash method-reveal overflow-hidden rounded-xl border border-neblina/20 bg-white text-tinta shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)]">
            <p className="bg-tinta px-4 py-3 text-center font-body text-base font-bold text-papel">
              Painel de Evolução
            </p>
            <p className="border-b border-tinta/10 bg-[#dbe5f3] px-4 py-1.5 text-center text-[0.7rem] font-semibold text-tinta/80">
              Indicadores automáticos do Registro Diário.
            </p>
            <p className="bg-tinta px-4 py-1.5 text-center text-[0.7rem] font-bold text-papel">
              Resumo geral
            </p>

            <div className="grid grid-cols-4 gap-px bg-tinta/10 p-px">
              <span className={cellLabel}>Dias registrados</span>
              <span className={cellLabel}>Horas estudadas</span>
              <span className={cellLabel}>Questões feitas</span>
              <span className={cellLabel}>Taxa de acerto</span>
              <span className={cellValue} data-cell="dias">
                <Num to={42} />
              </span>
              <span className={cellValue} data-cell="horas">
                <Num to={63.5} dec={1} />
              </span>
              <span className={cellValue} data-cell="questoes">
                <Num to={780} />
              </span>
              <span className={cellValue} data-cell="taxa">
                <Num to={74} suffix="%" />
              </span>
              <span className={cellLabel}>Matéria mais fraca</span>
              <span className={cellLabel}>Revisões pendentes</span>
              <span className={cellLabel}>Dias concluídos</span>
              <span className={cellLabel}>Meta emocional</span>
              <span className={`${cellValue} !text-[0.72rem]`}>Língua Inglesa</span>
              <span className={cellValue} data-cell="revisoes">
                <Num to={3} />
              </span>
              <span className={cellValue} data-cell="concluidos">
                <Num to={21} />
              </span>
              <span className={`${cellValue} !text-[0.68rem]`} data-cell="meta">
                Constância antes da perfeição.
              </span>
            </div>

            <p className="bg-[#dff0e4] px-4 py-1.5 text-center text-[0.7rem] font-bold text-tinta/85">
              Resumo por matéria
            </p>
            <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr_0.9fr] gap-px bg-tinta/10 p-px text-[0.72rem]">
              <span className="bg-tinta px-3 py-1.5 font-bold text-papel">Matéria</span>
              <span className="bg-tinta px-2 py-1.5 text-center font-bold text-papel">Horas</span>
              <span className="bg-tinta px-2 py-1.5 text-center font-bold text-papel">Taxa</span>
              <span className="bg-tinta px-2 py-1.5 text-center font-bold text-papel">
                Prioridade
              </span>
              {MATERIAS.map((m) => (
                <Fragment key={m.nome}>
                  <span className="mat-row bg-white px-3 py-2 font-semibold">{m.nome}</span>
                  <span className="mat-row bg-white px-2 py-2 text-center tabular-nums">
                    {m.horas}
                  </span>
                  <span className="mat-row bg-white px-2 py-2 text-center tabular-nums">
                    {m.taxa}
                  </span>
                  <span className="mat-row flex items-center justify-center bg-white px-2 py-1">
                    <span
                      className={`prio-chip rounded-full px-2.5 py-0.5 text-[0.62rem] font-bold ${
                        m.prio === 'Alta' ? 'bg-ambar text-tinta' : 'bg-tinta/10 text-tinta/60'
                      }`}
                    >
                      {m.prio}
                    </span>
                  </span>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
