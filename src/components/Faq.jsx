import { useRef, useState } from 'react'
import { gsap, useGSAP, reduceMotion } from '../lib/gsap'

const PERGUNTAS = [
  {
    q: 'O que está incluído no material?',
    a: 'Você recebe o Combo Passou Concursos Banco do Brasil, que inclui apostila completa e direcionada, sistema de acompanhamento de estudos, técnicas de estudo para concursos, controle de revisões, registro de ofensivas, questões por disciplina, Decorex com pegadinhas e pontos mais cobrados, além de acesso à comunidade no WhatsApp para avisos e atualizações sobre o concurso.',
  },
  {
    q: 'Quem desenvolveu este material?',
    a: 'O material foi desenvolvido pela equipe da Passou Concursos, com base no último edital do Banco do Brasil, na análise de provas anteriores da Cesgranrio e nos principais pontos cobrados em concursos bancários. A proposta é entregar um conteúdo simples, organizado e direcionado para quem quer estudar com mais clareza e parar de perder tempo com materiais soltos.',
  },
  {
    q: 'O material é indicado para iniciantes?',
    a: 'Sim. O Combo Passou Concursos Banco do Brasil foi pensado para quem quer começar com direção, mesmo que esteja iniciando do zero. Você vai encontrar uma estrutura organizada para entender por onde começar, como estudar, como revisar e como acompanhar sua evolução até a prova.',
  },
  {
    q: 'Como acesso o material após a compra?',
    a: 'Após a confirmação do pagamento, você recebe as instruções de acesso ao material digital. O acesso é simples, rápido e liberado para que você comece sua preparação o quanto antes.',
  },
  {
    q: 'O material é atualizado conforme o edital?',
    a: 'Sim. O material foi construído com base no último edital do Banco do Brasil. Caso o novo edital traga mudanças relevantes, você será avisado sobre as principais atualizações e orientações dentro da comunidade no WhatsApp.',
  },
  {
    q: 'Posso acessar pelo celular?',
    a: 'Sim. O material é digital e pode ser acessado pelo celular, computador, tablet ou notebook. Assim, você consegue estudar em casa, no trabalho, no transporte ou em qualquer momento livre da sua rotina.',
  },
  {
    q: 'Quanto tempo tenho de acesso?',
    a: 'Você terá acesso ao material para estudar no seu ritmo e consultar sempre que precisar durante sua preparação. A ideia é que você possa usar o Combo Passou Concursos Banco do Brasil desde agora até a prova, acompanhando sua evolução com mais organização.',
  },
  {
    q: 'O conteúdo serve para outros concursos bancários?',
    a: 'O foco principal do material é o concurso do Banco do Brasil. Mas muitos conteúdos também aparecem em outros concursos da área bancária, como Português, Matemática, Matemática Financeira, Conhecimentos Bancários, Informática, Vendas e Atendimento. Ainda assim, toda a preparação foi pensada especialmente para o Banco do Brasil e para o perfil da Cesgranrio.',
  },
  {
    q: 'Como funciona a política de reembolso?',
    a: 'Você tem 7 dias de garantia para testar o material. Caso entenda que o Combo Passou Concursos Banco do Brasil não é para você, basta solicitar o reembolso dentro do prazo da garantia pelo canal de atendimento informado após a compra.',
  },
  {
    q: 'Recebo nota fiscal?',
    a: 'Sim. A nota fiscal pode ser solicitada após a compra pelo canal de atendimento.',
  },
]

export default function Faq() {
  const root = useRef(null)
  const [aberta, setAberta] = useState(0)

  useGSAP(
    () => {
      if (reduceMotion()) return
      const q = gsap.utils.selector(root.current)
      gsap.from(q('.faq-reveal'), {
        autoAlpha: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="faq" ref={root} className="relative border-t border-neblina/10 bg-breu">
      <div className="mx-auto max-w-3xl px-5 py-24 lg:py-28">
        <p className="faq-reveal eyebrow text-center text-neblina">Perguntas frequentes</p>
        <h2 className="faq-reveal headline mt-3 text-center text-[clamp(1.7rem,3.4vw,2.6rem)]">
          O que você precisa saber <span className="text-ambar">antes de começar.</span>
        </h2>

        <div className="mt-12 space-y-3">
          {PERGUNTAS.map((item, i) => {
            const open = aberta === i
            return (
              <div
                key={item.q}
                className={`faq-reveal overflow-hidden rounded-xl border transition-colors duration-300 ${
                  open ? 'border-ambar/40 bg-painel' : 'border-neblina/15 bg-painel/50'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setAberta(open ? -1 : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="font-display text-[1.05rem] font-bold [font-stretch:112%]">
                    {item.q}
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    className={`h-4 w-4 shrink-0 text-ambar transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-neblina sm:px-6">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
