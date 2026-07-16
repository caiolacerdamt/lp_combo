import { useRef } from 'react'
import { gsap, useGSAP, reduceMotion } from '../lib/gsap'

const TIRED_IMG =
  'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?auto=format&fit=crop&w=900&q=70'

const ERROS = [
  { num: '01', title: 'PDFs acumulados', desc: 'Material de cinco fontes diferentes. Nenhum concluído.' },
  { num: '02', title: 'Aulas soltas', desc: 'Assistir o que aparece, não o que a prova cobra.' },
  { num: '03', title: 'Abraçar o edital inteiro', desc: 'Quando tudo é prioridade, nada é.' },
  { num: '04', title: 'Zero método aplicado', desc: 'Estudar tudo — e não aprender nada.' },
]

// posições de "bagunça" antes de a cena se organizar sozinha
const SCATTER = [
  { x: -170, y: 60, rotation: -9 },
  { x: 200, y: -70, rotation: 7 },
  { x: -80, y: 190, rotation: -5 },
  { x: 240, y: 110, rotation: 12 },
  { x: -260, y: -60, rotation: -12 },
  { x: 120, y: -150, rotation: 16 },
]

export default function Filter() {
  const root = useRef(null)

  useGSAP(
    () => {
      const el = root.current
      const q = gsap.utils.selector(el)
      const cards = q('.mess-card')
      const impact = q('.filter-impact')

      if (reduceMotion()) {
        // modo calmo: board já organizado, só fades de opacidade
        gsap.from(cards, {
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: { trigger: q('.mess-board')[0], start: 'top 80%', once: true },
        })
        gsap.from(impact, {
          autoAlpha: 0,
          duration: 0.9,
          scrollTrigger: { trigger: impact[0], start: 'top 88%', once: true },
        })
        return
      }

      gsap.from(q('.filter-reveal'), {
        autoAlpha: 0,
        y: 34,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      })

      const mm = gsap.matchMedia()

      // desktop: os cards nascem bagunçados e se organizam sozinhos quando a cena entra na tela
      mm.add('(min-width: 1024px)', () => {
        cards.forEach((card, i) => gsap.set(card, SCATTER[i % SCATTER.length]))
        gsap.set(impact, { autoAlpha: 0, y: 30 })

        gsap
          .timeline({
            scrollTrigger: { trigger: q('.mess-board')[0], start: 'top 62%', once: true },
          })
          .to(cards, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 1.6,
            ease: 'power3.inOut',
            stagger: 0.14,
            delay: 0.4,
          })
          .to(impact, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
      })

      mm.add('(max-width: 1023px)', () => {
        gsap.from(cards, {
          autoAlpha: 0,
          y: 40,
          rotation: (i) => (i % 2 ? 4 : -4),
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: q('.mess-board')[0], start: 'top 75%', once: true },
        })
        gsap.from(impact, {
          autoAlpha: 0,
          y: 30,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: impact[0], start: 'top 85%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="filtro" ref={root} className="relative bg-papel text-tinta">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 lg:py-28">
        <div className="max-w-3xl">
          <p className="filter-reveal text-xl leading-relaxed font-medium text-tinta">
            Dos candidatos que estavam presentes, cerca de{' '}
            <span className="font-bold text-erro">35% não terminou a prova</span> ou não atingiu
            a pontuação mínima necessária para continuar na disputa.
          </p>
          <p className="filter-reveal mt-6 text-tinta/60">
            E isso revela outro ponto importante:
          </p>
          <h2 className="filter-reveal headline mt-3 text-[clamp(1.7rem,3.3vw,2.55rem)]">
            muita gente não foi eliminada por falta de capacidade.{' '}
            <span className="underline decoration-ambar decoration-4 underline-offset-8">
              Foi eliminada por falta de direcionamento.
            </span>
          </h2>
          <div className="filter-reveal mt-6 max-w-2xl space-y-4 leading-relaxed text-tinta/70">
            <p>
              Na hora da prova, travaram em questões básicas, perderam tempo nas perguntas
              erradas e perceberam tarde demais que{' '}
              <span className="font-semibold text-tinta">
                estudar muito não significa estudar certo.
              </span>
            </p>
            <p>
              Candidatos que estudaram sem estratégia tentaram abraçar o edital inteiro,
              acumularam PDFs, assistiram a muitas aulas soltas e, no final, não dominaram o
              essencial: um método de estudo aplicado para a prova.
            </p>
            <p className="font-semibold text-erro">
              Resolveram estudar tudo e não aprenderam nada.
            </p>
          </div>
        </div>

        <div className="mess-board relative mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          <div className="mess-card relative row-span-2 overflow-hidden rounded-xl border border-tinta/10 bg-white shadow-[0_16px_40px_-18px_rgb(11_21_36/0.35)]">
            <div className="photo-duo h-full min-h-[220px]">
              <img
                src={TIRED_IMG}
                alt="Candidato cansado com a mão na cabeça diante do notebook"
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="absolute bottom-0 z-10 w-full px-4 py-3 font-mono text-[0.68rem] tracking-wide text-papel/90 uppercase">
              Seis abas abertas. Nenhuma direção.
            </p>
          </div>

          {ERROS.map((erro) => (
            <div
              key={erro.num}
              className="mess-card rounded-xl border border-tinta/10 border-l-4 border-l-erro bg-white p-5 shadow-[0_16px_40px_-18px_rgb(11_21_36/0.35)]"
            >
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-erro uppercase">
                <span className="mr-2 inline-block h-2 w-2 bg-erro align-baseline" />
                Erro {erro.num}
              </p>
              <p className="mt-2 font-display text-lg leading-snug font-bold [font-stretch:112%]">
                {erro.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-tinta/60">{erro.desc}</p>
            </div>
          ))}

          <div className="mess-card col-span-2 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-xl border border-tinta/10 bg-tinta p-6 text-papel shadow-[0_16px_40px_-18px_rgb(11_21_36/0.45)] lg:col-span-3">
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-erro uppercase">
                <span className="mr-2 inline-block h-2 w-2 bg-erro align-baseline" />
                Cenário comum
              </p>
              <p className="mt-2 font-display text-5xl font-black text-ambar [font-stretch:118%]">
                90 dias
              </p>
              <p className="mt-1.5 max-w-[18rem] text-sm leading-snug text-neblina">
                para a prova e o cronograma{' '}
                <span className="font-semibold text-papel">ainda em branco.</span>
              </p>
            </div>
            <div aria-hidden="true">
              <div className="flex gap-2">
                {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((dia) => (
                  <div key={dia} className="flex flex-col items-center gap-1.5">
                    <span className="flex h-12 w-9 items-center justify-center rounded-md border border-dashed border-neblina/30 font-mono text-[0.65rem] text-neblina/40 sm:h-14 sm:w-11">
                      —
                    </span>
                    <span className="font-mono text-[0.58rem] text-neblina/60 uppercase">
                      {dia}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center font-mono text-[0.6rem] tracking-[0.16em] text-neblina/50 uppercase">
                Nenhum bloco de estudo marcado
              </p>
            </div>
          </div>
        </div>

        <p className="filter-impact mt-12 text-center headline text-[clamp(1.6rem,3.2vw,2.4rem)]">
          Porque o <mark className="bg-ambar px-1.5 text-tinta">Banco do Brasil</mark> não
          elimina apenas quem não estudou.{' '}
          <span className="underline decoration-ambar decoration-4 underline-offset-8">
            Ele elimina quem estudou errado.
          </span>
        </p>
      </div>
    </section>
  )
}
