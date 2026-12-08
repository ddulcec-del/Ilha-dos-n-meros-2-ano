import { IslandInfo } from '../types/game';

export const TITLE_BACKDROP_PATH = '/src/assets/images/title_archipelago_backdrop_1795618715716.jpg';

export const ISLANDS: IslandInfo[] = [
  {
    id: 'numeros',
    title: 'Números até 1000',
    islandName: 'Ilha do Farol',
    shortLabel: 'Números',
    description: 'Centenas, dezenas e unidades, comparação (<, >, =), sequências e pares ou ímpares.',
    imagePath: '/src/assets/images/island_numeros_badge_1795618716576.jpg',
    accentColor: '#10B981',
    essentials: [
      'Ler, representar e decompor números naturais até 1000 (Centenas, Dezenas e Unidades).',
      'Comparar e ordenar números até 1000 usando os símbolos <, > e =.',
      'Identificar números pares e ímpares e descobrir regularidades em sequências (2 em 2, 5 em 5, 10 em 10, 100 em 100).'
    ]
  },
  {
    id: 'operacoes',
    title: 'Operações e Frações',
    islandName: 'Ilha das Caixas',
    shortLabel: 'Operações',
    description: 'Adição e subtração até 1000, tabuadas (2, 3, 4, 5, 10), dobro, metade e frações.',
    imagePath: '/src/assets/images/island_operacoes_badge_1795618715408.jpg',
    accentColor: '#F59E0B',
    essentials: [
      'Efetuar adições e subtrações até 1000 recorrendo a estratégias de cálculo mental.',
      'Compreender a multiplicação como adição de parcelas iguais e disposição retangular (tabuadas do 2, 3, 4, 5 e 10).',
      'Calcular o dobro, o triplo e a metade e reconhecer frações unitárias simples (1/2, 1/3 e 1/4).'
    ]
  },
  {
    id: 'geometria',
    title: 'Geometria e Medida',
    islandName: 'Ilha do Porto',
    shortLabel: 'Geometria',
    description: 'Figuras e sólidos geométricos, leitura de horas no relógio, Euro (€) e unidades de medida.',
    imagePath: '/src/assets/images/island_geometria_badge_1795618717383.jpg',
    accentColor: '#38BDF8',
    essentials: [
      'Identificar figuras planas (lados e vértices) e sólidos geométricos (faces planas e curvas).',
      'Ler e escrever horas no relógio analógico (hora certa, meia hora e quarto de hora).',
      'Reconhecer moedas e notas de Euro (€) em situações de compra e escolher unidades adequadas (cm, m, kg, l).'
    ]
  },
  {
    id: 'dados',
    title: 'Dados e Gráficos',
    islandName: 'Ilha do Observatório',
    shortLabel: 'Dados',
    description: 'Leitura e interpretação de pictogramas com escala e gráficos de barras simples.',
    imagePath: '/src/assets/images/island_dados_badge_1795618717652.jpg',
    accentColor: '#F43F5E',
    essentials: [
      'Recolher, organizar e interpretar informação apresentada em gráficos de barras simples.',
      'Ler pictogramas em que cada símbolo representa 1, 2 ou 5 unidades.',
      'Comparar frequências (maior, menor, total e diferença entre categorias).'
    ]
  }
];

export const ISLAND_BY_ID = Object.fromEntries(
  ISLANDS.map((island) => [island.id, island])
) as Record<IslandInfo['id'], IslandInfo>;
