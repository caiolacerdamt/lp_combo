export default function Footer() {
  return (
    <footer className="border-t border-neblina/10 bg-breu">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-base font-bold [font-stretch:112%]">
              Combo Banco do Brasil
            </p>
            <p className="mt-1 text-sm text-neblina">
              Preparação independente para concurso bancário.
            </p>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-aco">
            Este produto é independente e não possui vínculo oficial com o Banco do Brasil,
            Cesgranrio ou qualquer instituição organizadora. Informações sobre vagas futuras são
            baseadas em projeções e expectativas de mercado. Nenhum resultado de aprovação é
            garantido: aprovação depende de estudo e desempenho individual. Imagens ilustrativas.
          </p>
        </div>
        <p className="mt-10 border-t border-neblina/10 pt-6 text-xs text-aco">
          © {new Date().getFullYear()} Combo Banco do Brasil · Produto digital independente
        </p>
      </div>
    </footer>
  )
}
