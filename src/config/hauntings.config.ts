export type HauntingCategory = 'Assombração' | 'Maldição';
export type ThreatLevel = 'Baixo' | 'Médio' | 'Alto' | 'Crítico';

export interface HauntingEntry {
  readonly id: string;
  readonly name: string;
  readonly category: HauntingCategory;
  readonly threatLevel: ThreatLevel;
  readonly summary: string;
  readonly encounterHint: string;
  readonly accentColor: string;
}

export const HAUNTINGS_CATALOG: readonly HauntingEntry[] = [
  {
    id: 'sombra-do-limiar',
    name: 'Sombra do Limiar',
    category: 'Assombração',
    threatLevel: 'Baixo',
    summary:
      'Vulto silencioso que acompanha passos distantes e recua diante de luz direta.',
    encounterHint: 'Encontrada ao explorar áreas abertas no crepúsculo.',
    accentColor: '#6F9B78',
  },
  {
    id: 'lampejo-errante',
    name: 'Lampejo Errante',
    category: 'Assombração',
    threatLevel: 'Médio',
    summary:
      'Espírito inquieto que orbita antigos marcos de pedra emitindo estalos elétricos.',
    encounterHint: 'Manifesta-se próximo a estruturas antigas.',
    accentColor: '#D6A447',
  },
  {
    id: 'selo-de-cinzas',
    name: 'Selo de Cinzas',
    category: 'Maldição',
    threatLevel: 'Médio',
    summary:
      'Presença opressiva que drena o fôlego de quem permanece imóvel por muito tempo.',
    encounterHint: 'Ainda não combatido — investigue zonas tomadas por névoa densa.',
    accentColor: '#D6A447',
  },
  {
    id: 'vigia-sem-rosto',
    name: 'Vigia Sem Rosto',
    category: 'Assombração',
    threatLevel: 'Alto',
    summary:
      'Entidade alta de movimentos bruscos que imita a postura de seu alvo antes de atacar.',
    encounterHint: 'Ainda não combatido — patrulha ruínas periféricas.',
    accentColor: '#D6A447',
  },
  {
    id: 'coroa-espinhosa',
    name: 'Maldição da Coroa Espinhosa',
    category: 'Maldição',
    threatLevel: 'Alto',
    summary:
      'Ressonância amaldiçoada que distorce o equilíbrio e cria zonas de gravidade instável.',
    encounterHint: 'Ainda não combatido — desperta em altares corrompidos.',
    accentColor: '#792D32',
  },
  {
    id: 'eco-abissal',
    name: 'Eco Abissal',
    category: 'Assombração',
    threatLevel: 'Crítico',
    summary:
      'Manifestação ancestral rara capaz de dobrar sombras ao redor do campo de batalha.',
    encounterHint: 'Ainda não combatido — surge apenas após purificar outras maldições.',
    accentColor: '#792D32',
  },
];
