# Microsoft Clarity

## Objetivo

Habilitar a coleta de sessões e mapas de calor da landing page pelo Microsoft Clarity usando o projeto `xm2o5l3io7`.

## Implementação

- Inserir o snippet oficial fornecido pelo Clarity no elemento `<head>` de `index.html`.
- Mantê-lo como um script assíncrono independente, sem alterar o código React nem os rastreadores já existentes (Meta Pixel e Cakto).

## Fluxo de dados

Quando a página é carregada, o snippet cria a função global `window.clarity` e carrega assincronamente o script hospedado em `clarity.ms`. O serviço associa os dados de navegação ao projeto `xm2o5l3io7` para consulta no painel do Microsoft Clarity.

## Tratamento de falhas

Como o carregamento é assíncrono, uma indisponibilidade do Clarity não bloqueia nem interfere no carregamento da landing page.

## Verificação

Executar `npm run build` após a alteração para confirmar que a página continua compilando corretamente.
