import { DomainId, ExpeditionMode, GeometryFigureId, Question } from '../types/game';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeNumericOptions(correct: number, candidates: number[]): { options: string[]; correctIndex: number } {
  const unique = new Set<number>([correct]);
  for (const c of shuffle(candidates)) {
    if (c >= 0 && c !== correct) unique.add(c);
    if (unique.size >= 4) break;
  }
  let offset = 1;
  while (unique.size < 4) {
    const candidate = correct + offset;
    if (candidate >= 0) unique.add(candidate);
    offset = offset > 0 ? -offset : -offset + 1;
  }
  const finalNums = shuffle(Array.from(unique));
  return {
    options: finalNums.map((n) => String(n)),
    correctIndex: finalNums.indexOf(correct)
  };
}

let qCounter = 0;
function nextId(prefix: string): string {
  qCounter += 1;
  return `${prefix}-${Date.now()}-${qCounter}`;
}

/* ============================================================================
 * 1. NÚMEROS ATÉ 1000 (Ilha do Farol)
 * ========================================================================== */

function genMabBuild(): Question {
  const hundreds = randInt(1, 5);
  const tens = randInt(1, 6);
  const ones = randInt(1, 8);
  const target = hundreds * 100 + tens * 10 + ones;

  return {
    id: nextId('mab-build'),
    domain: 'numeros',
    aeCode: 'AE · Valor Posicional',
    aeTopic: 'Decomposição até 1000',
    prompt: `Constrói o número ${target} usando placas de 100, barras de 10 e cubos de 1.`,
    visual: { type: 'none' },
    interaction: {
      type: 'mab-builder',
      targetNumber: target
    },
    hintTier1: `Separa o número: ${hundreds} centena(s), ${tens} dezena(s) e ${ones} unidade(s).`,
    hintTier2: `Precisas de ${hundreds} placa(s) verde(s) de 100, ${tens} barra(s) azul(is) de 10 e ${ones} cubo(s) amarelo(s) de 1.`,
    explanation: `Excelente! ${hundreds} × 100 + ${tens} × 10 + ${ones} = ${target}.`
  };
}

function genMabRead(): Question {
  const hundreds = randInt(1, 4);
  const tens = randInt(0, 7);
  const ones = randInt(1, 9);
  const target = hundreds * 100 + tens * 10 + ones;

  const distractors = [
    hundreds * 100 + ones * 10 + tens,
    tens * 100 + hundreds * 10 + ones,
    target + 10,
    target - 10,
    target + 100
  ];
  const { options, correctIndex } = makeNumericOptions(target, distractors);

  return {
    id: nextId('mab-read'),
    domain: 'numeros',
    aeCode: 'AE · Leitura de Números',
    aeTopic: 'Material Multibásico (MAB)',
    prompt: 'Que número está representado no Material Multibásico?',
    visual: { type: 'mab-display', hundreds, tens, ones },
    interaction: { type: 'choice', options, correctIndex },
    hintTier1: 'Conta primeiro as placas verdes (100), depois as barras azuis (10) e por fim os cubos amarelos (1).',
    hintTier2: `São ${hundreds * 100} + ${tens * 10} + ${ones}.`,
    explanation: `${hundreds} centena(s) (${hundreds * 100}) + ${tens} dezena(s) (${tens * 10}) + ${ones} unidade(s) = ${target}.`
  };
}

function genCompareNumbers(): Question {
  const mode = randInt(0, 2);
  let leftVal: number;
  let rightVal: number;
  let leftLabel: string;
  let rightLabel: string;

  if (mode === 0) {
    // Equal expression comparison
    const c = randInt(2, 7);
    const d = randInt(1, 8);
    const u = randInt(1, 9);
    const val = c * 100 + d * 10 + u;
    leftVal = val;
    rightVal = val;
    leftLabel = `${c * 100} + ${d * 10} + ${u}`;
    rightLabel = `${val}`;
  } else {
    const a = randInt(120, 890);
    const diff = pickRandom([-100, -10, 10, 100, 19, -19]);
    const b = Math.max(100, Math.min(999, a + diff));
    leftVal = a;
    rightVal = b === a ? a + 10 : b;
    leftLabel = `${leftVal}`;
    rightLabel = `${rightVal}`;
  }

  const symbol = leftVal < rightVal ? '<' : leftVal > rightVal ? '>' : '=';
  const options = ['<  (menor que)', '>  (maior que)', '=  (igual a)'];
  const correctIndex = symbol === '<' ? 0 : symbol === '>' ? 1 : 2;

  return {
    id: nextId('compare'),
    domain: 'numeros',
    aeCode: 'AE · Comparação',
    aeTopic: 'Comparar números até 1000',
    prompt: 'Escolhe o símbolo correto para comparar os dois valores.',
    visual: { type: 'compare-cards', leftLabel, rightLabel },
    interaction: { type: 'choice', options, correctIndex },
    hintTier1: 'Compara primeiro o algarismo das centenas; se forem iguais, compara as dezenas e depois as unidades.',
    hintTier2: `${leftLabel} vale ${leftVal} e ${rightLabel} vale ${rightVal}.`,
    explanation: `${leftVal} ${symbol} ${rightVal}, porque ${
      symbol === '='
        ? 'ambos representam exatamente a mesma quantidade!'
        : symbol === '<'
        ? `${leftVal} é menor do que ${rightVal}.`
        : `${leftVal} é maior do que ${rightVal}.`
    }`
  };
}

function genSequence(): Question {
  const step = pickRandom([2, 5, 10, 100]);
  const start =
    step === 100
      ? randInt(1, 4) * 100
      : step === 10
      ? randInt(12, 65) * 10
      : step === 5
      ? randInt(4, 30) * 5
      : randInt(10, 45) * 2;
  const missingIdx = randInt(1, 3);
  const values: (number | null)[] = [0, 1, 2, 3, 4].map((i) => (i === missingIdx ? null : start + i * step));
  const correct = start + missingIdx * step;

  const { options, correctIndex } = makeNumericOptions(correct, [
    correct + step,
    correct - step,
    correct + 1,
    correct + 10
  ]);

  return {
    id: nextId('seq'),
    domain: 'numeros',
    aeCode: 'AE · Regularidades',
    aeTopic: `Contagens de ${step} em ${step}`,
    prompt: 'Qual é o número que falta na pedra da sequência?',
    visual: { type: 'sequence-stones', values, stepHint: `Salto regular de +${step}` },
    interaction: { type: 'choice', options, correctIndex },
    hintTier1: `Observa quanto aumenta de uma pedra para a seguinte: está sempre a somar ${step}!`,
    hintTier2: `Soma ${step} ao número que vem logo antes da pedra vazia.`,
    explanation: `A sequência avança de ${step} em ${step}. O número em falta é ${correct}.`
  };
}

function genParity(): Question {
  const wantEven = randInt(0, 1) === 0;
  const evenNum = randInt(6, 48) * 2;
  const odd1 = randInt(5, 45) * 2 + 1;
  const odd2 = randInt(5, 45) * 2 + 1;
  const odd3 = randInt(5, 45) * 2 + 1;
  const even2 = randInt(6, 48) * 2;
  const even3 = randInt(6, 48) * 2;

  const correct = wantEven ? evenNum : odd1;
  const distractors = wantEven ? [odd1, odd2, odd3] : [evenNum, even2, even3];
  const { options, correctIndex } = makeNumericOptions(correct, distractors);

  return {
    id: nextId('parity'),
    domain: 'numeros',
    aeCode: 'AE · Números Pares e Ímpares',
    aeTopic: 'Identificar paridade',
    prompt: wantEven
      ? 'Qual destes números é um número PAR?'
      : 'Qual destes números é um número ÍMPAR?',
    visual: { type: 'parity-pair', number: wantEven ? 6 : 7 },
    interaction: { type: 'choice', options, correctIndex },
    hintTier1: wantEven
      ? 'Os números pares terminam em 0, 2, 4, 6 ou 8 (dá para formar pares sem sobrar nenhum!).'
      : 'Os números ímpares terminam em 1, 3, 5, 7 ou 9 (sobra sempre 1 quando fazemos pares!).',
    hintTier2: `Olha apenas para o último algarismo (o das unidades) de cada número!`,
    explanation: `${correct} termina em ${correct % 10}, por isso é um número ${wantEven ? 'par' : 'ímpar'}.`
  };
}

/* ============================================================================
 * 2. OPERAÇÕES, TABUADAS E FRAÇÕES (Ilha das Caixas)
 * ========================================================================== */

function genArrayMultiplication(): Question {
  const rows = randInt(2, 5);
  const cols = pickRandom([2, 3, 4, 5, 10]);
  const product = rows * cols;
  const { options, correctIndex } = makeNumericOptions(product, [
    rows + cols,
    product + cols,
    Math.max(2, product - cols),
    product + 2
  ]);

  return {
    id: nextId('mult-array'),
    domain: 'operacoes',
    aeCode: 'AE · Multiplicação',
    aeTopic: `Tabuada do ${cols}`,
    prompt: `Há ${rows} filas com ${cols} caixas em cada fila (${rows} × ${cols}). Quantas caixas há ao todo?`,
    visual: { type: 'crate-array', rows, cols },
    interaction: { type: 'choice', options, correctIndex },
    hintTier1: `Podes somar ${cols} um total de ${rows} vezes.`,
    hintTier2: `${Array(rows).fill(cols).join(' + ')} = ${product}.`,
    explanation: `${rows} × ${cols} = ${product} caixas no total!`
  };
}

function genMentalAdditionSubtraction(): Question {
  const isAdd = randInt(0, 1) === 0;
  if (isAdd) {
    const a = randInt(12, 45) * 10 + randInt(0, 5);
    const b = pickRandom([20, 30, 40, 50, 100, 120, 25]);
    const ans = a + b;
    const { options, correctIndex } = makeNumericOptions(ans, [ans + 10, ans - 10, ans + 100, a - b]);
    const scenarios = [
      `A biblioteca da escola tinha ${a} livros e recebeu mais ${b}. Com quantos livros ficou?`,
      `O Dinis juntou ${a} pontos na primeira ronda e ${b} na segunda. Quantos pontos tem agora?`,
      `Calcula mentalmente: ${a} + ${b} = ?`
    ];
    return {
      id: nextId('mental-add'),
      domain: 'operacoes',
      aeCode: 'AE · Cálculo Mental',
      aeTopic: 'Adição até 1000',
      prompt: pickRandom(scenarios),
      visual: { type: 'number-jump', start: a, delta: b, operation: '+' },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: `Começa em ${a} e dá saltos de dezenas ou centenas para somar ${b}.`,
      hintTier2: `Soma primeiro as dezenas/centenas de ${b} a ${a}.`,
      explanation: `${a} + ${b} = ${ans}.`
    };
  } else {
    const a = randInt(25, 65) * 10;
    const b = pickRandom([20, 30, 40, 50, 100, 120]);
    const ans = a - b;
    const { options, correctIndex } = makeNumericOptions(ans, [ans + 10, ans - 10, ans + 20, a + b]);
    const scenarios = [
      `Num pomar havia ${a} laranjas e colheram-se ${b}. Quantas laranjas ficaram nas árvores?`,
      `A Beatriz tinha ${a} cromos e deu ${b} ao seu amigo. Com quantos cromos ficou?`,
      `Calcula mentalmente: ${a} − ${b} = ?`
    ];
    return {
      id: nextId('mental-sub'),
      domain: 'operacoes',
      aeCode: 'AE · Cálculo Mental',
      aeTopic: 'Subtração até 1000',
      prompt: pickRandom(scenarios),
      visual: { type: 'number-jump', start: a, delta: b, operation: '-' },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: `Parte de ${a} e recua ${b} na reta numérica.`,
      hintTier2: `Tira ${Math.floor(b / 10)} dezena(s) a ${a}.`,
      explanation: `${a} − ${b} = ${ans}.`
    };
  }
}

function genDoubleHalf(): Question {
  const mode = randInt(0, 2);
  if (mode === 0) {
    const n = pickRandom([6, 7, 8, 9, 12, 15, 20, 25, 30]);
    const ans = n * 2;
    const { options, correctIndex } = makeNumericOptions(ans, [n + 2, n * 3, ans - 2, ans + 10]);
    return {
      id: nextId('dobro'),
      domain: 'operacoes',
      aeCode: 'AE · Dobro, Triplo e Metade',
      aeTopic: 'Dobro de um número',
      prompt: `Qual é o DOBRO de ${n}?`,
      visual: { type: 'crate-array', rows: 2, cols: Math.min(n, 10) },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: `O dobro significa multiplicar por 2 (ou somar ${n} + ${n}).`,
      hintTier2: `Calcula ${n} + ${n}.`,
      explanation: `O dobro de ${n} é 2 × ${n} = ${ans}.`
    };
  } else if (mode === 1) {
    const n = pickRandom([8, 10, 12, 14, 16, 18, 20, 24, 30, 40]);
    const ans = n / 2;
    const { options, correctIndex } = makeNumericOptions(ans, [n * 2, ans + 2, Math.max(1, ans - 2), n - 2]);
    return {
      id: nextId('metade'),
      domain: 'operacoes',
      aeCode: 'AE · Dobro, Triplo e Metade',
      aeTopic: 'Metade de um número',
      prompt: `Qual é a METADE de ${n}?`,
      visual: { type: 'none' },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: `A metade é dividir ${n} em 2 partes exatamente iguais.`,
      hintTier2: `Que número somado com ele próprio dá ${n}?`,
      explanation: `A metade de ${n} é ${ans}, porque ${ans} + ${ans} = ${n}.`
    };
  } else {
    const n = pickRandom([3, 4, 5, 6, 7, 8, 10]);
    const ans = n * 3;
    const { options, correctIndex } = makeNumericOptions(ans, [n * 2, n + 3, ans + 3, ans - 2]);
    return {
      id: nextId('triplo'),
      domain: 'operacoes',
      aeCode: 'AE · Dobro, Triplo e Metade',
      aeTopic: 'Triplo de um número',
      prompt: `Qual é o TRIPLO de ${n}?`,
      visual: { type: 'crate-array', rows: 3, cols: n },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: `O triplo significa multiplicar por 3 (${n} + ${n} + ${n}).`,
      hintTier2: `Calcula 3 × ${n}.`,
      explanation: `O triplo de ${n} é 3 × ${n} = ${ans}.`
    };
  }
}

function genFractionInteractive(): Question {
  const denom = pickRandom([2, 3, 4]);
  const shape = pickRandom<'bar' | 'circle'>(['bar', 'circle']);
  const nameMap: Record<number, string> = {
    2: 'metade (1/2)',
    3: 'terça parte (1/3)',
    4: 'quarta parte (1/4)'
  };

  if (randInt(0, 1) === 0) {
    return {
      id: nextId('frac-paint'),
      domain: 'operacoes',
      aeCode: 'AE · Frações Unitárias',
      aeTopic: `Representar 1/${denom}`,
      prompt: `Clica para pintar ${nameMap[denom]} da figura!`,
      visual: { type: 'none' },
      interaction: {
        type: 'fraction-paint',
        totalParts: denom,
        targetParts: 1,
        shape
      },
      hintTier1: `A figura está dividida em ${denom} partes iguais. Para representar 1/${denom}, pinta apenas 1 parte.`,
      hintTier2: `Seleciona exatamente 1 das ${denom} fatias e confirma.`,
      explanation: `Muito bem! 1 parte em ${denom} partes iguais representa a fração 1/${denom}.`
    };
  } else {
    const options = shuffle(['1/2', '1/3', '1/4', '1/5']);
    const targetStr = `1/${denom}`;
    return {
      id: nextId('frac-read'),
      domain: 'operacoes',
      aeCode: 'AE · Frações Unitárias',
      aeTopic: 'Identificar frações',
      prompt: 'Que fração representa a parte pintada da figura?',
      visual: { type: 'fraction-display', totalParts: denom, shadedParts: 1, shape },
      interaction: {
        type: 'choice',
        options,
        correctIndex: options.indexOf(targetStr)
      },
      hintTier1: 'Conta primeiro em quantas partes iguais a figura inteira está dividida (número de baixo).',
      hintTier2: `Há 1 parte pintada num total de ${denom} partes iguais.`,
      explanation: `1 parte pintada em ${denom} partes iguais escreve-se 1/${denom}.`
    };
  }
}

/* ============================================================================
 * 3. GEOMETRIA E MEDIDA (Ilha do Porto)
 * ========================================================================== */

function genAnalogClock(): Question {
  const hour = randInt(1, 11);
  const minute = pickRandom([0, 15, 30, 45]);

  const formatClock = (h: number, m: number) =>
    `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

  const correctStr = formatClock(hour, minute);
  const wrongCandidates = [
    formatClock(hour === 12 ? 1 : hour + 1, minute),
    formatClock(hour, (minute + 30) % 60),
    formatClock(hour, minute === 0 ? 15 : 0),
    formatClock(hour === 1 ? 12 : hour - 1, minute)
  ];

  const uniqueOpts = new Set<string>([correctStr]);
  for (const w of wrongCandidates) {
    uniqueOpts.add(w);
    if (uniqueOpts.size >= 4) break;
  }
  const options = shuffle(Array.from(uniqueOpts));

  const minuteWord =
    minute === 0
      ? 'hora certa (em ponto)'
      : minute === 15
      ? 'um quarto de hora (15 minutos)'
      : minute === 30
      ? 'meia hora (30 minutos)'
      : 'três quartos de hora (45 minutos)';

  return {
    id: nextId('clock'),
    domain: 'geometria',
    aeCode: 'AE · Medida do Tempo',
    aeTopic: 'Leitura do relógio',
    prompt: 'Que horas está a marcar este relógio analógico?',
    visual: { type: 'analog-clock', hours: hour, minutes: minute },
    interaction: { type: 'choice', options, correctIndex: options.indexOf(correctStr) },
    hintTier1: 'O ponteiro mais curto indica as horas e o ponteiro mais comprido indica os minutos.',
    hintTier2: `O ponteiro das horas aponta para o ${hour} e os minutos estão em ${minuteWord}.`,
    explanation: `O relógio marca ${correctStr} (${hour} horas e ${minute === 0 ? 'zero' : minute} minutos).`
  };
}

function genEuroCashier(): Question {
  const item = pickRandom([
    { name: 'um caderno ilustrado', cents: 250 },
    { name: 'uma caixa de lápis de cor', cents: 320 },
    { name: 'um livro de histórias', cents: 650 },
    { name: 'uma bússola de explorador', cents: 470 },
    { name: 'um lanche com sumo e maçã', cents: 180 },
    { name: 'uma mochila pequena', cents: 750 }
  ]);

  const euros = Math.floor(item.cents / 100);
  const cents = item.cents % 100;
  const priceLabel = cents === 0 ? `${euros} €` : `${euros} € e ${cents} cêntimos`;

  return {
    id: nextId('euro'),
    domain: 'geometria',
    aeCode: 'AE · Dinheiro (Euro)',
    aeTopic: 'Contar moedas e notas',
    prompt: `Vais comprar ${item.name} por ${priceLabel}. Clica nas notas e moedas para pagar o valor exato!`,
    visual: { type: 'none' },
    interaction: {
      type: 'euro-cashier',
      targetCents: item.cents
    },
    hintTier1: `Começa por juntar os ${euros} euros inteiros e depois completa os ${cents} cêntimos.`,
    hintTier2: `Lembra-te que 1 € equivale a 100 cêntimos (por exemplo, 50 c + 50 c = 1 €).`,
    explanation: `Pagamento exato! ${priceLabel} corresponde a ${item.cents} cêntimos.`
  };
}

function genGeometryShape(): Question {
  const bank: {
    figureId: GeometryFigureId;
    prompt: string;
    options: string[];
    correct: string;
    aeTopic: string;
    hint1: string;
    hint2: string;
    explanation: string;
  }[] = [
    {
      figureId: 'pentagono',
      prompt: 'Como se chama esta figura plana que tem 5 lados e 5 vértices?',
      options: ['Pentágono', 'Hexágono', 'Quadrado', 'Triângulo'],
      correct: 'Pentágono',
      aeTopic: 'Figuras planas',
      hint1: 'Conta os lados da figura: são 5 lados retos!',
      hint2: '"Penta" quer dizer cinco.',
      explanation: 'Um polígono com 5 lados e 5 vértices chama-se pentágono.'
    },
    {
      figureId: 'hexagono',
      prompt: 'Quantos vértices (cantos) tem este hexágono?',
      options: ['6', '5', '4', '8'],
      correct: '6',
      aeTopic: 'Lados e vértices',
      hint1: 'Os vértices são os pontos onde os lados se encontram.',
      hint2: 'Num polígono, o número de vértices é igual ao número de lados.',
      explanation: 'O hexágono tem 6 lados e 6 vértices.'
    },
    {
      figureId: 'cubo',
      prompt: 'Quantas faces quadradas tem este sólido geométrico (o cubo)?',
      options: ['6', '4', '8', '12'],
      correct: '6',
      aeTopic: 'Sólidos geométricos',
      hint1: 'Pensa num dado de jogar: quantos lados planos tem um dado?',
      hint2: 'Tem 1 face em cima, 1 em baixo e 4 à volta.',
      explanation: 'O cubo é um sólido geométrico com 6 faces quadradas iguais.'
    },
    {
      figureId: 'cilindro',
      prompt: 'Qual é o nome deste sólido geométrico que tem 2 faces planas circulares e 1 superfície curva?',
      options: ['Cilindro', 'Cone', 'Esfera', 'Cubo'],
      correct: 'Cilindro',
      aeTopic: 'Sólidos geométricos',
      hint1: 'Tem a forma de uma lata de conserva ou de um tambor.',
      hint2: 'Rola facilmente porque tem uma superfície curva, mas tem duas bases circulares.',
      explanation: 'O cilindro tem duas bases circulares planas e uma superfície lateral curva.'
    },
    {
      figureId: 'piramide',
      prompt: 'Que figura plana vês nas faces laterais desta pirâmide quadrangular?',
      options: ['Triângulo', 'Círculo', 'Retângulo', 'Hexágono'],
      correct: 'Triângulo',
      aeTopic: 'Faces dos sólidos',
      hint1: 'Observa os lados inclinados que sobem até ao bico (vértice) no topo.',
      hint2: 'Cada face lateral tem 3 lados.',
      explanation: 'As faces laterais de uma pirâmide são sempre triângulos.'
    },
    {
      figureId: 'paralelepipedo',
      prompt: 'Este sólido parece uma caixa de sapatos. Como se chama?',
      options: ['Paralelepípedo', 'Cone', 'Esfera', 'Pirâmide'],
      correct: 'Paralelepípedo',
      aeTopic: 'Sólidos geométricos',
      hint1: 'Tem 6 faces retangulares (ou quadradas e retangulares).',
      hint2: 'É parecido com o cubo, mas mais comprido.',
      explanation: 'O paralelepípedo retângulo tem 6 faces planas com a forma de retângulos.'
    }
  ];

  const picked = pickRandom(bank);
  const shuffled = shuffle(picked.options);

  return {
    id: nextId('geom'),
    domain: 'geometria',
    aeCode: 'AE · Geometria',
    aeTopic: picked.aeTopic,
    prompt: picked.prompt,
    visual: { type: 'geometry-figure', figureId: picked.figureId },
    interaction: {
      type: 'choice',
      options: shuffled,
      correctIndex: shuffled.indexOf(picked.correct)
    },
    hintTier1: picked.hint1,
    hintTier2: picked.hint2,
    explanation: picked.explanation
  };
}

function genMeasureUnits(): Question {
  const bank: {
    objectKey: 'lapis' | 'mesa' | 'mochila' | 'garrafa' | 'campo' | 'maca';
    prompt: string;
    options: string[];
    correct: string;
    topic: string;
    hint1: string;
    hint2: string;
    explanation: string;
  }[] = [
    {
      objectKey: 'lapis',
      prompt: 'Qual é a medida mais adequada para o comprimento de um lápis novo?',
      options: ['18 cm', '18 m', '18 kg', '18 l'],
      correct: '18 cm',
      topic: 'Comprimento (cm / m)',
      hint1: 'O comprimento mede-se em metros (m) ou centímetros (cm).',
      hint2: '18 metros seria do tamanho de um prédio! Um lápis cabe na régua da escola.',
      explanation: 'Um lápis mede cerca de 18 centímetros (18 cm).'
    },
    {
      objectKey: 'garrafa',
      prompt: 'Que unidade usamos para medir a água que cabe dentro desta garrafa?',
      options: ['1 litro (1 l)', '1 metro (1 m)', '1 quilograma (1 kg)', '1 centímetro (1 cm)'],
      correct: '1 litro (1 l)',
      topic: 'Capacidade (l)',
      hint1: 'Para medir líquidos (capacidade), não usamos metros nem quilos.',
      hint2: 'A capacidade mede-se em litros (l).',
      explanation: 'A capacidade de líquidos como a água mede-se em litros (l).'
    },
    {
      objectKey: 'mochila',
      prompt: 'A mochila da Mariana tem livros lá dentro. Qual é a massa mais provável da mochila?',
      options: ['3 kg', '3 cm', '3 l', '300 m'],
      correct: '3 kg',
      topic: 'Massa (kg)',
      hint1: 'Quando pesamos um objeto numa balança, medimos a massa.',
      hint2: 'A unidade de massa usada para mochilas ou pessoas é o quilograma (kg).',
      explanation: 'A massa de uma mochila escolar mede-se em quilogramas (cerca de 3 kg).'
    },
    {
      objectKey: 'campo',
      prompt: 'Qual é a medida mais adequada para o comprimento de um campo de futebol da escola?',
      options: ['40 m', '40 cm', '40 l', '40 kg'],
      correct: '40 m',
      topic: 'Comprimento (cm / m)',
      hint1: 'Um campo de futebol é grande, muito maior do que uma régua de 30 cm.',
      hint2: 'Comprimentos grandes medem-se em metros (m).',
      explanation: 'Um campo de jogos escolar mede dezenas de metros (40 m).'
    }
  ];

  const picked = pickRandom(bank);
  const shuffled = shuffle(picked.options);
  return {
    id: nextId('measure'),
    domain: 'geometria',
    aeCode: 'AE · Medida',
    aeTopic: picked.topic,
    prompt: picked.prompt,
    visual: { type: 'measure-object', objectKey: picked.objectKey },
    interaction: {
      type: 'choice',
      options: shuffled,
      correctIndex: shuffled.indexOf(picked.correct)
    },
    hintTier1: picked.hint1,
    hintTier2: picked.hint2,
    explanation: picked.explanation
  };
}

/* ============================================================================
 * 4. ORGANIZAÇÃO E TRATAMENTO DE DADOS (Ilha do Observatório)
 * ========================================================================== */

function genBarChartQuestion(): Question {
  const themes = [
    {
      title: 'Fruta preferida do 2.º A',
      unitLabel: 'alunos',
      labels: ['Maçã', 'Banana', 'Morango', 'Laranja'],
      colors: ['#EF4444', '#F59E0B', '#EC4899', '#F97316']
    },
    {
      title: 'Animais observados no parque',
      unitLabel: 'animais',
      labels: ['Pássaros', 'Coelhos', 'Esquilos', 'Patos'],
      colors: ['#0EA5E9', '#10B981', '#D97706', '#6366F1']
    },
    {
      title: 'Livros lidos em Outubro',
      unitLabel: 'livros',
      labels: ['Inês', 'Tomás', 'Lara', 'Mateus'],
      colors: ['#10B981', '#3B82F6', '#F43F5E', '#8B5CF6']
    }
  ];

  const theme = pickRandom(themes);
  const vals = shuffle([3, 5, 7, 9, 11]).slice(0, 4);
  const bars = theme.labels.map((label, idx) => ({
    label,
    value: vals[idx],
    color: theme.colors[idx]
  }));

  const qType = randInt(0, 2);
  if (qType === 0) {
    // Max
    const maxBar = [...bars].sort((a, b) => b.value - a.value)[0];
    const options = shuffle(bars.map((b) => b.label));
    return {
      id: nextId('bar-max'),
      domain: 'dados',
      aeCode: 'AE · Gráfico de Barras',
      aeTopic: 'Identificar o máximo',
      prompt: `Observa o gráfico "${theme.title}". Qual tem a maior quantidade?`,
      visual: { type: 'bar-chart', title: theme.title, unitLabel: theme.unitLabel, bars },
      interaction: { type: 'choice', options, correctIndex: options.indexOf(maxBar.label) },
      hintTier1: 'Procura a barra mais alta no gráfico.',
      hintTier2: `Compara a altura das barras: a mais alta chega ao ${maxBar.value}.`,
      explanation: `${maxBar.label} tem a barra mais alta, com ${maxBar.value} ${theme.unitLabel}.`
    };
  } else if (qType === 1) {
    // Difference between max and min
    const sorted = [...bars].sort((a, b) => b.value - a.value);
    const maxBar = sorted[0];
    const minBar = sorted[sorted.length - 1];
    const diff = maxBar.value - minBar.value;
    const { options, correctIndex } = makeNumericOptions(diff, [diff + 1, diff + 2, maxBar.value, minBar.value]);
    return {
      id: nextId('bar-diff'),
      domain: 'dados',
      aeCode: 'AE · Gráfico de Barras',
      aeTopic: 'Comparar frequências',
      prompt: `Quantos ${theme.unitLabel} há a MAIS em "${maxBar.label}" do que em "${minBar.label}"?`,
      visual: { type: 'bar-chart', title: theme.title, unitLabel: theme.unitLabel, bars },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: `Lê os dois valores no gráfico e calcula a diferença entre eles.`,
      hintTier2: `Calcula ${maxBar.value} − ${minBar.value}.`,
      explanation: `${maxBar.label} tem ${maxBar.value} e ${minBar.label} tem ${minBar.value}. A diferença é ${maxBar.value} − ${minBar.value} = ${diff}.`
    };
  } else {
    // Total
    const total = bars.reduce((acc, b) => acc + b.value, 0);
    const { options, correctIndex } = makeNumericOptions(total, [total + 2, total - 2, total + 4, total - 4]);
    return {
      id: nextId('bar-total'),
      domain: 'dados',
      aeCode: 'AE · Gráfico de Barras',
      aeTopic: 'Calcular o total',
      prompt: `Qual é o total de ${theme.unitLabel} registados neste gráfico?`,
      visual: { type: 'bar-chart', title: theme.title, unitLabel: theme.unitLabel, bars },
      interaction: { type: 'choice', options, correctIndex },
      hintTier1: 'Soma o valor de cada uma das 4 barras.',
      hintTier2: `Soma: ${bars.map((b) => b.value).join(' + ')}.`,
      explanation: `Somando todas as barras: ${bars.map((b) => b.value).join(' + ')} = ${total} ${theme.unitLabel}.`
    };
  }
}

function genPictogramQuestion(): Question {
  const configs: {
    title: string;
    iconType: 'star' | 'book' | 'apple' | 'bike';
    scale: number;
    noun: string;
    rowNames: string[];
  }[] = [
    {
      title: 'Bicicletas na escola por dia',
      iconType: 'bike',
      scale: 2,
      noun: 'bicicletas',
      rowNames: ['2.ª feira', '3.ª feira', '4.ª feira']
    },
    {
      title: 'Estrelas ganhas por equipa',
      iconType: 'star',
      scale: 5,
      noun: 'estrelas',
      rowNames: ['Equipa Azul', 'Equipa Verde', 'Equipa Sol']
    },
    {
      title: 'Maçãs colhidas no pomar',
      iconType: 'apple',
      scale: 2,
      noun: 'maçãs',
      rowNames: ['Manhã', 'Tarde', 'Fim do dia']
    }
  ];

  const cfg = pickRandom(configs);
  const iconCounts = shuffle([2, 3, 4, 5]).slice(0, 3);
  const rows = cfg.rowNames.map((label, idx) => ({
    label,
    icons: iconCounts[idx]
  }));

  const targetRow = pickRandom(rows);
  const totalForRow = targetRow.icons * cfg.scale;

  const { options, correctIndex } = makeNumericOptions(totalForRow, [
    targetRow.icons, // Classic 2nd-grade trap: forgetting the scale!
    totalForRow + cfg.scale,
    Math.max(1, totalForRow - cfg.scale),
    targetRow.icons + cfg.scale
  ]);

  return {
    id: nextId('picto'),
    domain: 'dados',
    aeCode: 'AE · Pictogramas',
    aeTopic: `Escala: 1 símbolo = ${cfg.scale}`,
    prompt: `Atenção à legenda! Quantas ${cfg.noun} tem "${targetRow.label}"?`,
    visual: {
      type: 'pictogram',
      title: cfg.title,
      iconType: cfg.iconType,
      scale: cfg.scale,
      rows
    },
    interaction: { type: 'choice', options, correctIndex },
    hintTier1: `Cada símbolo desenhado vale ${cfg.scale} ${cfg.noun}, não vale apenas 1!`,
    hintTier2: `Há ${targetRow.icons} símbolos em "${targetRow.label}". Multiplica ${targetRow.icons} × ${cfg.scale}.`,
    explanation: `Em "${targetRow.label}" há ${targetRow.icons} símbolos e cada um vale ${cfg.scale}: ${targetRow.icons} × ${cfg.scale} = ${totalForRow} ${cfg.noun}.`
  };
}

/* ============================================================================
 * PUBLIC SESSION GENERATOR
 * ========================================================================== */

const DOMAIN_GENERATORS: Record<DomainId, (() => Question)[]> = {
  numeros: [genMabBuild, genMabRead, genCompareNumbers, genSequence, genParity],
  operacoes: [genArrayMultiplication, genMentalAdditionSubtraction, genDoubleHalf, genFractionInteractive],
  geometria: [genAnalogClock, genEuroCashier, genGeometryShape, genMeasureUnits],
  dados: [genBarChartQuestion, genPictogramQuestion]
};

export function generateSessionQuestions(mode: ExpeditionMode): Question[] {
  if (mode === 'todas') {
    // 12 challenges: 3 from each Aprendizagem Essencial domain, ordered as an island expedition
    const domains: DomainId[] = ['numeros', 'operacoes', 'geometria', 'dados'];
    const result: Question[] = [];
    for (const domain of domains) {
      const gens = shuffle(DOMAIN_GENERATORS[domain]);
      for (let i = 0; i < 3; i++) {
        result.push(gens[i % gens.length]());
      }
    }
    return result;
  }

  // Single-island mode: 8 varied questions from the chosen domain
  const gens = DOMAIN_GENERATORS[mode];
  const result: Question[] = [];
  for (let i = 0; i < 8; i++) {
    const gen = gens[i % gens.length];
    result.push(gen());
  }
  return shuffle(result);
}
