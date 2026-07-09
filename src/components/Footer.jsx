import { INSTAGRAM_URL, WHATSAPP_URL } from '../config'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    handle: '@passou.concursos',
    href: INSTAGRAM_URL,
    Icon: FaInstagram,
  },
  {
    label: 'WhatsApp',
    handle: 'WhatsApp',
    href: WHATSAPP_URL,
    Icon: FaWhatsapp,
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-neblina/10 bg-breu">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-neblina sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display font-bold text-papel [font-stretch:112%]">
            Combo Banco do Brasil - Passou Concursos
          </p>
          <p className="mt-1">Canais oficiais para avisos, bastidores e atendimento.</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              title={link.label}
              className="inline-flex items-center gap-2 transition-colors hover:text-mel"
            >
              <link.Icon className="h-4 w-4" aria-hidden="true" />
              <span>{link.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
