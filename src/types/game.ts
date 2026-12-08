export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY' | 'GAME_OVER';

export type DomainId = 'numeros' | 'operacoes' | 'geometria' | 'dados';

export type ExpeditionMode = 'todas' | DomainId;

export type DifficultyMode = 'explorador' | 'desafio';

export interface IslandInfo {
  id: DomainId;
  title: string;
  islandName: string;
  shortLabel: string;
  description: string;
  imagePath: string;
  accentColor: string;
  essentials: string[];
}

export type QuestionInteraction =
  | {
      type: 'choice';
      options: string[];
      correctIndex: number;
    }
  | {
      type: 'mab-builder';
      targetNumber: number;
    }
  | {
      type: 'euro-cashier';
      targetCents: number;
    }
  | {
      type: 'fraction-paint';
      totalParts: number;
      targetParts: number;
      shape: 'bar' | 'circle';
    };

export type QuestionVisual =
  | { type: 'none' }
  | { type: 'mab-display'; hundreds: number; tens: number; ones: number }
  | { type: 'compare-cards'; leftLabel: string; rightLabel: string }
  | { type: 'sequence-stones'; values: (number | null)[]; stepHint: string }
  | { type: 'parity-pair'; number: number }
  | { type: 'crate-array'; rows: number; cols: number }
  | { type: 'number-jump'; start: number; delta: number; operation: '+' | '-' }
  | { type: 'fraction-display'; totalParts: number; shadedParts: number; shape: 'bar' | 'circle' }
  | { type: 'analog-clock'; hours: number; minutes: number }
  | { type: 'geometry-figure'; figureId: GeometryFigureId }
  | { type: 'measure-object'; objectKey: 'lapis' | 'mesa' | 'mochila' | 'garrafa' | 'campo' | 'maca' }
  | { type: 'bar-chart'; title: string; unitLabel: string; bars: { label: string; value: number; color: string }[] }
  | { type: 'pictogram'; title: string; iconType: 'star' | 'book' | 'apple' | 'bike'; scale: number; rows: { label: string; icons: number }[] };

export type GeometryFigureId =
  | 'triangulo'
  | 'quadrado'
  | 'retangulo'
  | 'pentagono'
  | 'hexagono'
  | 'circulo'
  | 'cubo'
  | 'paralelepipedo'
  | 'piramide'
  | 'cilindro'
  | 'cone'
  | 'esfera';

export interface Question {
  id: string;
  domain: DomainId;
  aeCode: string;
  aeTopic: string;
  prompt: string;
  visual: QuestionVisual;
  interaction: QuestionInteraction;
  hintTier1: string;
  hintTier2: string;
  explanation: string;
}

export interface DomainProgress {
  answered: number;
  correct: number;
}

export interface AnswerFeedback {
  isCorrect: boolean;
  message: string;
  explanation: string;
  pointsAwarded: number;
}
