import React from 'react';
import { Award, Home, Play, RotateCcw, ShieldAlert, Star } from 'lucide-react';
import { ISLANDS } from '../../data/curriculum';
import { DomainId, DomainProgress, GameState } from '../../types/game';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onExitToTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({ onResume, onRestart, onExitToTitle }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-heading"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FCFBF7] text-slate-900 border border-[#D8CEBC] shadow-2xl p-6 sm:p-7 space-y-5 animate-pop-in">
        <div>
          <h2 id="pause-heading" className="text-2xl font-display font-bold text-slate-900">
            Jogo em Pausa
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Respira fundo e escolhe o que queres fazer a seguir.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#133831] hover:bg-[#0D2923] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Continuar Expedição</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-slate-100 border border-[#D4CBB8] text-slate-800 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Recomeçar Desafios</span>
          </button>
          <button
            type="button"
            onClick={onExitToTitle}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-slate-100 border border-[#D4CBB8] text-slate-700 font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Voltar ao Mapa Principal</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface EndModalProps {
  gameState: Extract<GameState, 'ROUND_SUMMARY' | 'GAME_OVER'>;
  score: number;
  bestStreak: number;
  totalQuestions: number;
  correctCount: number;
  domainStats: Record<DomainId, DomainProgress>;
  onPlayAgain: () => void;
  onExitToTitle: () => void;
}

export const EndSummaryModal: React.FC<EndModalProps> = ({
  gameState,
  score,
  bestStreak,
  totalQuestions,
  correctCount,
  domainStats,
  onPlayAgain,
  onExitToTitle
}) => {
  const isVictory = gameState === 'ROUND_SUMMARY';
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const stars = !isVictory ? (ratio >= 0.5 ? 1 : 0) : ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;

  const activeDomains = ISLANDS.filter((island) => domainStats[island.id]?.answered > 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-heading"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#FCFBF7] text-slate-900 border border-[#D8CEBC] shadow-2xl p-6 sm:p-8 space-y-6 animate-pop-in">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 mb-1">
            {isVictory ? <Award className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8 text-red-600" />}
          </div>
          <h2 id="summary-heading" className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            {isVictory ? 'Expedição Concluída!' : 'Ficaste sem Escudos!'}
          </h2>
          <p className="text-sm text-slate-600">
            {isVictory
              ? 'Completaste todos os desafios desta aventura matemática.'
              : 'Os erros fazem parte da aprendizagem. Podes tentar outra vez!'}
          </p>

          {/* Earned Stars */}
          <div className="flex items-center justify-center gap-2 pt-2" aria-label={`${stars} de 3 estrelas`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-9 h-9 ${
                  n <= stars ? 'text-amber-500 fill-amber-400' : 'text-slate-300 fill-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F2EDE2] p-3 border border-[#DED5C3]">
            <div className="text-xs text-slate-600 font-medium">Pontuação</div>
            <div className="text-xl font-bold font-mono-num text-slate-900 mt-0.5">{score}</div>
          </div>
          <div className="rounded-xl bg-[#F2EDE2] p-3 border border-[#DED5C3]">
            <div className="text-xs text-slate-600 font-medium">Acertos</div>
            <div className="text-xl font-bold font-mono-num text-slate-900 mt-0.5">
              {correctCount}/{totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-[#F2EDE2] p-3 border border-[#DED5C3]">
            <div className="text-xs text-slate-600 font-medium">Melhor Série</div>
            <div className="text-xl font-bold font-mono-num text-slate-900 mt-0.5">{bestStreak}</div>
          </div>
        </div>

        {/* Aprendizagens Essenciais Mastery Breakdown */}
        {activeDomains.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-700">Desempenho por Aprendizagem Essencial</div>
            <div className="space-y-2">
              {activeDomains.map((island) => {
                const st = domainStats[island.id];
                const pct = Math.round((st.correct / st.answered) * 100);
                return (
                  <div
                    key={island.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F4EFE4] border border-[#E2D9C8]"
                  >
                    <span className="text-sm font-semibold text-slate-800">{island.title}</span>
                    <div className="flex items-center gap-2.5 text-xs font-bold font-mono-num text-slate-700">
                      <span>{st.correct}/{st.answered}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#133831] hover:bg-[#0D2923] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Jogar Novamente</span>
          </button>
          <button
            type="button"
            onClick={onExitToTitle}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-slate-100 border border-[#D4CBB8] text-slate-800 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            <span>Escolher Ilha</span>
          </button>
        </div>
      </div>
    </div>
  );
};
