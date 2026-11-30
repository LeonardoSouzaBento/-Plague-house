# `src/systems/`

Esta pasta é reservada para **sistemas transversais** do jogo que não pertencem a uma única cena ou entidade visual.

Exemplos futuros:
- `audio/` — Sintetizador Web Audio / gerenciador de efeitos sonoros e música com controle de volume e mudo.
- `save/` — Persistência local (`localStorage` / `IndexedDB`) de progresso e configurações.
- `events/` — Barramento tipado de eventos de gameplay (ex.: coleta, dano, checkpoint).

## Regras
- Sistemas não devem importar componentes de `src/ui/` ou `src/features/`.
- Exponha interfaces pequenas e puras para serem consumidas por `features/` e `app/`.
