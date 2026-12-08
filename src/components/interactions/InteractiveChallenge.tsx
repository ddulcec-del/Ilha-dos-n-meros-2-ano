import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { AnswerFeedback, Question } from '../../types/game';
import { soundEngine } from '../../utils/sound';

interface Props {
  question: Question;
  feedback: AnswerFeedback | null;
  onSubmitChoice: (selectedIndex: number) => void;
  onSubmitDirect: (isCorrect: boolean) => void;
}

const EURO_ITEMS = [
  { id: '5e', label: '5 €', cents: 500, kind: 'note' as const },
  { id: '2e', label: '2 €', cents: 200, kind: 'coin' as const },
  { id: '1e', label: '1 €', cents: 100, kind: 'coin' as const },
  { id: '50c', label: '50 c', cents: 50, kind: 'coin' as const },
  { id: '20c', label: '20 c', cents: 20, kind: 'coin' as const },
  { id: '10c', label: '10 c', cents: 10, kind: 'coin' as const },
  { id: '5c', label: '5 c', cents: 5, kind: 'coin' as const }
];

export const InteractiveChallenge: React.FC<Props> = ({
  question,
  feedback,
  onSubmitChoice,
  onSubmitDirect
}) => {
  const interaction = question.interaction;

  // State for MAB builder
  const [hundreds, setHundreds] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);

  // State for Euro cashier
  const [selectedCoins, setSelectedCoins] = useState<typeof EURO_ITEMS>([]);

  // State for Fraction painter
  const [paintedParts, setPaintedParts] = useState<number[]>([]);

  // Reset local interactive builders when question changes
  useEffect(() => {
    setHundreds(0);
    setTens(0);
    setOnes(0);
    setSelectedCoins([]);
    setPaintedParts([]);
  }, [question.id]);

  // Keyboard shortcuts 1-4 for choice questions
  useEffect(() => {
    if (feedback || interaction.type !== 'choice') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= interaction.options.length) {
        e.preventDefault();
        onSubmitChoice(num - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [feedback, interaction, onSubmitChoice]);

  if (interaction.type === 'choice') {
    const gridCols = interaction.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2';
    return (
      <div className={`grid ${gridCols} gap-3`}>
        {interaction.options.map((opt, idx) => {
          const isCorrectOpt = idx === interaction.correctIndex;
          let stateClasses =
            'bg-white hover:bg-amber-50 border-[#D4CBB8] hover:border-amber-500 text-slate-900 shadow-xs';
          if (feedback) {
            if (isCorrectOpt) {
              stateClasses = 'bg-emerald-50 border-emerald-600 text-emerald-950';
            } else {
              stateClasses = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={Boolean(feedback)}
              onClick={() => onSubmitChoice(idx)}
              className={`min-h-[54px] px-4 py-3 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${stateClasses}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#EFE9DC] text-slate-700 font-mono-num text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="text-base sm:text-lg font-bold font-display leading-snug">{opt}</span>
              </div>
              {feedback && isCorrectOpt && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                  <Check className="w-4 h-4" /> Correto
                </span>
              )}
              {feedback && !isCorrectOpt && !feedback.isCorrect && (
                <X className="w-4 h-4 text-slate-300 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  if (interaction.type === 'mab-builder') {
    const currentTotal = hundreds * 100 + tens * 10 + ones;
    const isAnswered = Boolean(feedback);

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="text-xs font-semibold text-slate-700">O teu tabuleiro MAB</span>
            <span className="text-lg font-bold font-mono-num text-slate-900">
              Total atual: {currentTotal}
            </span>
          </div>

          <div className="min-h-[84px] flex flex-wrap items-center justify-center gap-4 rounded-lg bg-white/80 p-3 border border-[#E2D9C8]">
            {currentTotal === 0 ? (
              <span className="text-sm text-slate-500">Clica nos botões abaixo para adicionar blocos.</span>
            ) : (
              <>
                {hundreds > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {Array.from({ length: hundreds }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => {
                          soundEngine.playRemoveBlock();
                          setHundreds((h) => Math.max(0, h - 1));
                        }}
                        title="Clica para remover 100"
                        className="w-11 h-11 rounded bg-emerald-600 border-2 border-emerald-800 text-white text-xs font-bold font-mono-num hover:opacity-85 transition-opacity"
                      >
                        100
                      </button>
                    ))}
                  </div>
                )}
                {tens > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {Array.from({ length: tens }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => {
                          soundEngine.playRemoveBlock();
                          setTens((t) => Math.max(0, t - 1));
                        }}
                        title="Clica para remover 10"
                        className="w-5 h-11 rounded bg-sky-600 border border-sky-800 text-white text-[10px] font-bold font-mono-num hover:opacity-85 transition-opacity"
                      >
                        10
                      </button>
                    ))}
                  </div>
                )}
                {ones > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {Array.from({ length: ones }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => {
                          soundEngine.playRemoveBlock();
                          setOnes((o) => Math.max(0, o - 1));
                        }}
                        title="Clica para remover 1"
                        className="w-6 h-6 rounded bg-amber-400 border border-amber-700 text-amber-950 text-[10px] font-bold font-mono-num hover:opacity-85 transition-opacity"
                      >
                        1
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isAnswered || hundreds >= 9}
              onClick={() => {
                soundEngine.playPlaceBlock();
                setHundreds((h) => h + 1);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              +100 (Centena)
            </button>
            <button
              type="button"
              disabled={isAnswered || tens >= 12}
              onClick={() => {
                soundEngine.playPlaceBlock();
                setTens((t) => t + 1);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              +10 (Dezena)
            </button>
            <button
              type="button"
              disabled={isAnswered || ones >= 12}
              onClick={() => {
                soundEngine.playPlaceBlock();
                setOnes((o) => o + 1);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap"
            >
              +1 (Unidade)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isAnswered || currentTotal === 0}
              onClick={() => {
                soundEngine.playRemoveBlock();
                setHundreds(0);
                setTens(0);
                setOnes(0);
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Limpar
            </button>
            <button
              type="button"
              disabled={isAnswered || currentTotal === 0}
              onClick={() => onSubmitDirect(currentTotal === interaction.targetNumber)}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#133831] hover:bg-[#0D2923] disabled:opacity-40 text-white font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Check className="w-4 h-4" /> Confirmar
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (interaction.type === 'euro-cashier') {
    const totalCents = selectedCoins.reduce((sum, c) => sum + c.cents, 0);
    const euros = Math.floor(totalCents / 100);
    const cents = totalCents % 100;
    const isAnswered = Boolean(feedback);

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="text-xs font-semibold text-slate-700">Bandeja de pagamento (clica numa moeda para tirar)</span>
            <span className="text-lg font-bold font-mono-num text-slate-900">
              {euros},{String(cents).padStart(2, '0')} €
            </span>
          </div>
          <div className="min-h-[68px] flex flex-wrap items-center gap-2 rounded-lg bg-white/80 p-3 border border-[#E2D9C8]">
            {selectedCoins.length === 0 ? (
              <span className="text-sm text-slate-500">Escolhe as notas e moedas abaixo.</span>
            ) : (
              selectedCoins.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => {
                    soundEngine.playRemoveBlock();
                    setSelectedCoins((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  className={
                    item.kind === 'note'
                      ? 'px-3 py-1.5 rounded-md bg-emerald-100 border-2 border-emerald-700 text-emerald-950 font-bold text-xs font-mono-num'
                      : 'w-11 h-11 rounded-full bg-amber-300 border-2 border-amber-700 text-amber-950 font-bold text-xs font-mono-num flex items-center justify-center'
                  }
                >
                  {item.label}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {EURO_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={isAnswered || selectedCoins.length >= 14}
                onClick={() => {
                  soundEngine.playPlaceBlock();
                  setSelectedCoins((prev) => [...prev, item]);
                }}
                className={
                  item.kind === 'note'
                    ? 'min-h-[44px] px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm font-mono-num border-b-2 border-emerald-950 transition-transform active:scale-95'
                    : 'w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs font-mono-num border-2 border-amber-700 shadow-xs transition-transform active:scale-95 flex items-center justify-center'
                }
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isAnswered || selectedCoins.length === 0}
              onClick={() => {
                soundEngine.playRemoveBlock();
                setSelectedCoins([]);
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Limpar
            </button>
            <button
              type="button"
              disabled={isAnswered || totalCents === 0}
              onClick={() => onSubmitDirect(totalCents === interaction.targetCents)}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#133831] hover:bg-[#0D2923] disabled:opacity-40 text-white font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Check className="w-4 h-4" /> Pagar
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (interaction.type === 'fraction-paint') {
    const isAnswered = Boolean(feedback);
    const togglePart = (idx: number) => {
      if (isAnswered) return;
      soundEngine.playPlaceBlock();
      setPaintedParts((prev) =>
        prev.includes(idx) ? prev.filter((p) => p !== idx) : [...prev, idx]
      );
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-[#F2EDE2] p-5 border border-[#DED5C3]">
          {interaction.shape === 'bar' ? (
            <div className="flex w-full max-w-xs h-16 rounded-xl overflow-hidden border-2 border-slate-800 bg-white">
              {Array.from({ length: interaction.totalParts }).map((_, idx) => {
                const active = paintedParts.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => togglePart(idx)}
                    aria-label={`Parte ${idx + 1} de ${interaction.totalParts}`}
                    className={`flex-1 border-r last:border-r-0 border-slate-800 transition-colors cursor-pointer ${
                      active ? 'bg-amber-500' : 'bg-[#FAF6EE] hover:bg-amber-100'
                    }`}
                  />
                );
              })}
            </div>
          ) : (
            <svg viewBox="0 0 140 140" className="w-40 h-40">
              {Array.from({ length: interaction.totalParts }).map((_, idx) => {
                const startAngle = (idx * 2 * Math.PI) / interaction.totalParts - Math.PI / 2;
                const endAngle = ((idx + 1) * 2 * Math.PI) / interaction.totalParts - Math.PI / 2;
                const r = 60;
                const x1 = 70 + r * Math.cos(startAngle);
                const y1 = 70 + r * Math.sin(startAngle);
                const x2 = 70 + r * Math.cos(endAngle);
                const y2 = 70 + r * Math.sin(endAngle);
                const largeArc = 2 * Math.PI / interaction.totalParts > Math.PI ? 1 : 0;
                const active = paintedParts.includes(idx);

                return (
                  <path
                    key={idx}
                    d={`M 70 70 L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                    fill={active ? '#F59E0B' : '#FAF6EE'}
                    stroke="#1E293B"
                    strokeWidth="3"
                    onClick={() => togglePart(idx)}
                    className="cursor-pointer transition-opacity hover:opacity-90"
                  />
                );
              })}
            </svg>
          )}
          <span className="text-xs font-semibold text-slate-700 font-mono-num">
            Partes pintadas: {paintedParts.length} / {interaction.totalParts}
          </span>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isAnswered || paintedParts.length === 0}
            onClick={() => onSubmitDirect(paintedParts.length === interaction.targetParts)}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#133831] hover:bg-[#0D2923] disabled:opacity-40 text-white font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Check className="w-4 h-4" /> Confirmar Fração
          </button>
        </div>
      </div>
    );
  }

  return null;
};
