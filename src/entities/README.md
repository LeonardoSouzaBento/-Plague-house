# `src/entities/`

Esta pasta é reservada para **entidades reutilizáveis do mundo 3D** que possuem representação física/visual própria e podem ser instanciadas em múltiplas fases.

Exemplos futuros:
- `interactables/` — Portas, interruptores, baús, terminais.
- `collectibles/` — Itens coletáveis com colisor sensor (`sensor` no Rapier).
- `npcs/` — Personagens não-jogáveis e agentes com comportamento próprio.

## Regras
- Cada entidade deve encapsular sua própria malha, colisor Rapier e descarte de recursos.
- Use `InstancedMesh` quando instanciar dezenas de objetos visuais repetidos.
