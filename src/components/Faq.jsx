import { useRef, useState } from 'react'
import { gsap, useGSAP, reduceMotion } from '../lib/gsap'

const PERGUNTAS = [
  {
    q: 'Como e quando recebo o acesso?',
    a: 'O acesso é liberado de forma imediata após a confirmação do pagamento. Você recebe tudo por e-mail: a apostila, o Decorex, o Sistema de Acompanhamento de Estudos e o convite da comunidade no WhatsApp.',
  },
  {
    q: 'Serve para quem está começando do zero?',
    a: 'Sim. O material foi organizado em ordem de prioridade justamente para quem não sabe por onde começar: você segue a trilha, registra seus estudos na planilha e evolui no seu ritmo — mesmo com 1 hora livre por dia.',
  },
  {
    q: 'O material está atualizado para o próximo edital?',
    a: 'A apostila foi construída com base no último edital do Banco do Brasil, nas provas anteriores e no perfil da banca. Quando o novo edital sair, você é avisado na comunidade e recebe as orientações de ajuste da preparação.',
  },
  {
    q: 'Funciona no celular?',
    a: 'Sim. A apostila e o Decorex são digitais e abrem em qualquer dispositivo. A planilha de acompanhamento roda no Google Sheets, então você pode registrar seus estudos pelo celular ou pelo computador.',
  },
  {
    q: 'E se eu não gostar do material?',
    a: 'Você tem 7 dias de garantia incondicional. Se o combo não fizer sentido para você, basta pedir o reembolso dentro desse prazo e devolvemos 100% do valor.',
  },
  {
    q: 'O produto é do Banco do Brasil?',
    a: 'Não. O Combo Banco do Brasil é um produto independente do Passou Concursos, sem vínculo oficial com o Banco do Brasil, a Cesgranrio ou qualquer instituição organizadora. As informações sobre vagas futuras são baseadas em projeções de mercado.',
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
