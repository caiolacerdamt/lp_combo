import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

export default function CountUp({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.8,
  className = '',
}) {
  const ref = useRef(null)

  const fmt = (v) =>
    prefix +
    v.toLocaleString('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) +
    suffix

  useGSAP(() => {
    const el = ref.current
    // contar números é mudança de texto, não movimento: roda também no modo calmo
    const state = { v: 0 }
    el.textContent = fmt(0)
    gsap.to(state, {
      v: to,
      duration,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => {
        el.textContent = fmt(state.v)
      },
    })
  }, [])

  return (
    <span ref={ref} className={className}>
      {fmt(to)}
    </span>
  )
}
