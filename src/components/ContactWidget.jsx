import { WHATSAPP_URL } from '../config'
import { FaWhatsapp } from 'react-icons/fa6'

export default function ContactWidget() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Em caso de dúvidas, chame pelo WhatsApp"
      title="Em caso de dúvidas"
      className="fixed right-4 bottom-4 z-50 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-verde/30 bg-verde text-tinta shadow-[0_16px_40px_-18px_rgb(0_0_0/0.75)] transition duration-300 hover:-translate-y-1 hover:bg-[#44d68a] hover:shadow-[0_22px_48px_-18px_rgb(46_184_114/0.55)] sm:right-6 sm:bottom-6 sm:w-auto sm:gap-2.5 sm:px-4"
    >
      <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
      <span className="hidden pr-1 text-left leading-tight sm:block">
        <span className="block font-display text-sm font-black [font-stretch:112%]">
          Em caso de dúvidas
        </span>
      </span>
    </a>
  )
}
