# LP — Combo Banco do Brasil

Landing page animada (scroll storytelling) para o Combo Banco do Brasil: apostila direcionada + Decorex + sistema de acompanhamento de estudos.

**Stack:** Vite + React 19 + Tailwind CSS v4 + GSAP (ScrollTrigger, SplitText) + Lenis (scroll suave).

## Rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera a versão de produção em /dist
npm run preview   # serve o build localmente
```

## Antes de publicar

1. **Link do checkout** — edite [src/config.js](src/config.js) e troque `CHECKOUT_URL` pelo link real (Hotmart, Kiwify, Eduzz…). Hoje ele aponta para a própria seção de oferta (`#oferta`).
2. **Preço** — `PRICE` e `PRICE_ANCHOR` também ficam em `src/config.js`.
3. **Imagens** — o hero usa as versões responsivas `public/banco-640.webp` e `public/banco-997.webp`; a apostila usa `public/capa-apostila-nobg.png`. Duas fotos de apoio ainda vêm do Unsplash via hotlink (sala vazia em `Shock.jsx` e candidato cansado em `Filter.jsx`); para não depender de terceiros, baixe-as para `public/` e atualize as constantes `*_IMG`.

## Estrutura narrativa (uma seção por "questão")

| Seção | Componente | Movimento principal |
| --- | --- | --- |
| 1. Oportunidade | `Hero.jsx` | Headline em máscara, foto do banco, cards flutuantes (CSS) com count-up |
| 2. Choque | `Shock.jsx` | Sala de aula: 5 de 10 candidatos somem sozinhos + contador 47,6% (roda ao entrar na tela) |
| 3. Filtro | `Filter.jsx` | Cards de erro (vermelhos) bagunçados se organizam sozinhos ao entrar na tela |
| 4. Método | `Method.jsx` | Painel de estudos se preenche em 5 capítulos (pin + scrub no desktop) |
| 5. Produtos | `Products.jsx` | Capa real da apostila flutuando + deck Decorex (crase/Copom) que vira e alterna |
| 6. Oferta | `Offer.jsx` | Itens entram no "pacote", preço ancora e CTA pulsa |

## Modos de movimento

- **Completo** (padrão): pin, scrub, parallax, loops.
- **Calmo**: entra automaticamente quando o sistema pede "reduzir movimento" — só fades de opacidade e contadores, sem pin/scrub. **No Windows, desligar "Mostrar animações" (Configurações → Facilidade de Acesso → Vídeo) faz o navegador cair neste modo.**
- Override para teste: `?motion=full` ou `?motion=calm` na URL.

No mobile não há pin: as seções usam animações simples de entrada e um CTA fixo no rodapé.

## Aviso legal

O rodapé mantém o texto de independência (sem vínculo com Banco do Brasil ou Cesgranrio). Não remova — ele protege a operação do produto.
