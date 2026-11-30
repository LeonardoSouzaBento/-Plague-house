# Diretrizes Visuais do Jogo

Documento de orientação artística e de interface do projeto.

## 1. Direção Artística Geral

A identidade visual do jogo deve combinar:
- Paisagens e ambientação inspiradas em **The Last of Us**.
- Interfaces, menus e telas informativas inspirados em **Alan Wake**.
- Uma atmosfera de suspense e terror sóbria, realista e imersiva, sem exageros visuais.

A prioridade é transmitir um mundo natural, crível e habitável, que pode se tornar ameaçador pelo contexto, pela iluminação e pela composição — não por filtros escuros aplicados indiscriminadamente.

---

## 2. Paisagens, Cenários e Cores

**Referência principal:** The Last of Us.

A direção visual dos cenários deve funcionar tanto em áreas rurais e naturais quanto em ambientes urbanos, interiores e cenas diurnas.

### Princípios
- Usar cores naturais, levemente dessaturadas, mas não excessivamente cinzentas.
- Preservar a variedade de cores da natureza: verdes de vegetação, tons terrosos, marrons, ocres, azuis do céu e cores de flores e objetos.
- Evitar aplicar um filtro cinza uniforme sobre toda a imagem.
- Manter contraste e legibilidade entre personagem, cenário e objetos interativos.
- Usar iluminação coerente com o horário, clima e ambiente da cena.
- Permitir cenas diurnas claras, com céu, vegetação e áreas iluminadas visualmente agradáveis.
- Em cenas noturnas ou internas, criar escuridão por meio da iluminação e da composição, sem eliminar todos os detalhes.
- Usar neblina, poeira, chuva, partículas e efeitos atmosféricos somente quando fizerem sentido para a cena.
- Evitar saturação excessiva, aparência cartunesca ou cores artificiais sem justificativa narrativa.

### Paleta ambiental orientativa
- Verdes naturais e oliva para vegetação.
- Verdes acinzentados para folhagens em ambientes frios ou sombrios.
- Marrons, terra, areia e madeira para áreas rurais.
- Cinzas neutros e quentes para concreto, pedra e estruturas.
- Azuis suaves para céu, água e atmosferas diurnas.
- Tons quentes de sol no amanhecer, entardecer e iluminação interna.

> A paleta deve ser adaptável ao ambiente. Não tornar o cinza a cor dominante de todas as cenas.

---

## 3. Iluminação e Atmosfera

- Priorizar iluminação naturalista e coerente.
- Preservar detalhes nas sombras e nas áreas iluminadas.
- Evitar exposição excessiva, sombras completamente pretas ou contraste artificial exagerado.
- Usar luz solar, céu, iluminação indireta e fontes locais para construir a atmosfera.
- Em cenas de terror, aumentar a tensão por composição, visibilidade limitada, som e contexto, sem prejudicar a leitura do cenário.
- Manter materiais e iluminação consistentes entre objetos próximos.

---

## 4. Interface, Menus e Telas Informativas

**Referência principal:** Alan Wake.

A interface deve ser sóbria, cinematográfica, minimalista e funcional. Deve parecer parte de um jogo de suspense, mas continuar fácil de ler e operar em celulares.

### Características
- Tipografia predominantemente em **CAIXA ALTA** para títulos, opções e rótulos curtos.
- Composição limpa, com bastante espaço entre grupos de informação.
- Preferência por texto sem contornos, sem sombras e sem efeitos decorativos.
- Evitar bordas permanentes em botões e excesso de caixas.
- Usar separação por espaçamento, alinhamento, contraste e hierarquia tipográfica.
- Painéis informativos podem usar fundos escuros discretos e semitransparentes quando necessário para legibilidade.
- Animações curtas, suaves e discretas; evitar efeitos chamativos.
- Ícones simples, monocromáticos e consistentes.
- Não usar sangue, rachaduras, caveiras, respingos, ruído ou texturas de terror como decoração padrão da interface.

---

## 5. Paleta da Interface

### Cores-base
- Preto profundo: `#101112`
- Carvão: `#202225`
- Cinza de superfície: `#30343A`
- Cinza secundário: `#414449`
- Texto principal claro: `#E5E2DA`
- Texto secundário: `#B8B5AD`
- Vermelho escuro de alerta: `#792D32`

### Cores semânticas de estado
- Amarelo/âmbar para atenção, interação disponível ou estado que exige cuidado: `#D6A447`
- Verde natural para confirmação, sucesso ou estado seguro: `#6F9B78`

> Usar amarelo/âmbar e verde com moderação, apenas quando houver significado funcional. Não transformar essas cores em decoração dominante. Garantir contraste suficiente entre texto, ícones e fundo.

---

## 6. Botões e Controles para Mobile

- Altura-base mínima dos botões: `36px`.
- Sempre que o espaço permitir, preferir áreas de toque maiores, especialmente para ações principais.
- Considerar espaçamento suficiente entre controles para evitar toques acidentais.
- Não reduzir a área interativa ao tamanho do texto ou do ícone.
- Usar rótulos curtos, legíveis e preferencialmente em caixa alta.
- Priorizar botões sem borda e sem sombra, seguindo a linguagem visual de Alan Wake.
- Indicar interação por mudança sutil de cor, opacidade, fundo ou marcador lateral.
- Estados de foco, pressionado, selecionado, desabilitado e carregando devem ser distinguíveis.
- Não depender apenas da cor para comunicar estados: combinar cor com texto, ícone ou outro indicador.
- Em telas sensíveis ao toque, não depender de hover para revelar informações ou ações.

> A altura de `36px` é o mínimo de referência do sistema, não uma meta para todos os controles. Ações principais e controles usados frequentemente podem ser maiores para melhorar a usabilidade mobile.

---

## 7. Hierarquia e Legibilidade

- Títulos devem ser claramente distintos de rótulos e textos auxiliares.
- Usar poucas famílias tipográficas e pesos bem definidos.
- Evitar textos longos em caixa alta; reservar caixa alta para títulos, opções e rótulos.
- Manter contraste adequado em cenas claras e escuras.
- Não colocar texto diretamente sobre imagens complexas sem uma área de apoio que garanta legibilidade.
- A interface deve continuar clara em diferentes tamanhos de tela e orientações.

---

## 8. Consistência Entre Cenas

Todas as cenas devem compartilhar a mesma linguagem visual, mas podem adaptar a intensidade da atmosfera ao contexto:
- **Ambientes rurais e diurnos:** cores naturais, verdes e terrosos preservados.
- **Ambientes urbanos:** cinzas, concreto, ferrugem e vegetação espontânea.
- **Interiores:** materiais e iluminação coerentes com o local.
- **Cenas noturnas:** paleta mais escura, mantendo informação visual suficiente.
- **Menus e telas informativas:** linguagem minimalista, cinematográfica e legível.

---

## 9. O que Evitar

- Filtro cinza ou dessaturação excessiva em todas as paisagens.
- Cenários permanentemente escuros, mesmo durante o dia.
- Interface excessivamente ornamentada ou poluída.
- Botões pequenos ou com áreas de toque insuficientes.
- Bordas, sombras e brilhos decorativos em todos os componentes.
- Vermelho usado em excesso.
- Amarelo e verde usados sem significado funcional.
- Texturas de terror aplicadas indiscriminadamente.
- Efeitos visuais que prejudiquem leitura, desempenho ou acessibilidade.

---

## 10. Princípio Final

O mundo deve parecer natural, detalhado e convincente, com uma atmosfera inspirada em **The Last of Us**. A interface deve ser discreta, cinematográfica e funcional, inspirada em **Alan Wake**. O terror deve surgir principalmente da ambientação, da narrativa, da iluminação e da experiência de jogo — não de uma interface visualmente carregada.
