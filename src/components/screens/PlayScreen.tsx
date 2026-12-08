import React, { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  Pause,
  Shield,
  Volume2,
  VolumeX,
  XCircle
} from 'lucide-react';
import { ISLAND_BY_ID } from '../../data/curriculum';
import { AnswerFeedback, DifficultyMode, Question } from '../../types/game';
import { InteractiveChallenge } from '../interactions/InteractiveChallenge';
import { QuestionVisualView } from '../visuals/QuestionVisualView';

interface Props {
  isActive: boolean;
  questions: Question[];
  currentIndex: number;
  difficulty: DifficultyMode;
  score: number;
  streak: number;
  shields: number;
  maxShields: number;
  hintTier: number;
  feedback: AnswerFeedback | null;
  isMuted: boolean;
  shakeBoard: boolean;
  onRequestHint: () => void;
  onSubmitChoice: (selectedIndex: number) => void;
  onSubmitDirect: (isCorrect: boolean) => void;
  onNextQuestion: () => void;
  onToggleMute: () => void;
  onPause: () => void;
}

export const PlayScreen: React.FC<Props> = ({
  isActive,
  questions,
  currentIndex,
  difficulty,
  score,
  streak,
  shields,
  maxShields,
  hintTier,
  feedback,
  isMuted,
  shakeBoard,
  onRequestHint,
  onSubmitChoice,
  onSubmitDirect,
  onNextQuestion,
  onToggleMute,
  onPause
}) => {
  const question = questions[currentIndex];
  const island = ISLAND_BY_ID[question.domain];

  // Keyboard shortcuts during active play: H = hint, Enter/Space = next when feedback visible, M = mute, Esc = pause
  useEffect(() => {
    if (!isActive) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onPause();
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onToggleMute();
      } else if (e.key.toLowerCase() === 'h' && !feedback) {
        e.preventDefault();
        onRequestHint();
      } else if ((e.key === 'Enter' || e.key === ' ') && feedback) {
        e.preventDefault();
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [feedback, isActive, onNextQuestion, onPause, onRequestHint, onToggleMute]);

  return (
    <div className="min-h-screen w-full bg-[#133831] flex flex-col justify-between p-4 sm:p-6">
      {/* Perimeter HUD (non-occluding, pointer-events-none wrapper) */}
      <header className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 pointer-events-none text-white pb-3">
        <div className="flex items-center gap-3 pointer-events-auto">
          <img
            src={island.imagePath}
            alt={island.islandName}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-lg object-cover border border-white/20 shrink-0"
          />
          <div>
            <div className="font-display font-bold text-base sm:text-lg leading-tight">{island.islandName}</div>
            <div className="text-xs text-amber-200/90 flex items-center gap-1.5">
              <span>{island.title}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">Desafio {currentIndex + 1}/{questions.length}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 pointer-events-auto">
          {difficulty === 'desafio' && (
            <div className="flex items-center gap-1" aria-label={`${shields} de ${maxShields} escudos`}>
              {Array.from({ length: maxShields }).map((_, i) => (
                <Shield
                  key={i}
                  className={`w-5 h-5 ${
                    i < shields ? 'text-amber-400 fill-amber-400' : 'text-white/25'
                  }`}
                />
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 text-sm font-mono-num">
            <span className="inline-flex items-center gap-1 text-amber-300 font-bold" title="Série atual">
              <Flame className="w-4 h-4" />
              <span>×{streak}</span>
            </span>
            <span aria-hidden="true" className="text-white/30">|</span>
            <span className="font-bold text-white">{score} pts</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
            </button>
            <button
              type="button"
              onClick={onPause}
              aria-label="Pausa"
              className="min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Pause className="w-4 h-4" />
              <span className="hidden sm:inline">Pausa</span>
            </button>
          </div>
        </div>
      </header>

      {/* Expedition Stepping-Stone Progress Strip */}
      <div className="w-full max-w-3xl mx-auto pb-4">
        <div className="flex items-center gap-1.5">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isDone = idx < currentIndex;
            return (
              <div
                key={q.id}
                className={`h-2 flex-1 rounded-full transition-colors duration-200 ${
                  isCurrent
                    ? 'bg-amber-400'
                    : isDone
                    ? 'bg-emerald-400'
                    : 'bg-white/15'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Main Centered Playfield Card */}
      <main className="flex-1 flex items-center justify-center py-2">
        <div
          key={question.id}
          className={`w-full max-w-3xl rounded-2xl bg-[#FCFBF7] text-slate-900 border-2 border-[#D8CEBC] shadow-2xl p-5 sm:p-7 space-y-5 animate-pop-in ${
            shakeBoard ? 'animate-gentle-shake' : ''
          }`}
        >
          {/* Quiet Metadata Header & Hint Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-900">
              <span>{question.aeCode}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-600">{question.aeTopic}</span>
            </div>

            {!feedback && (
              <button
                type="button"
                disabled={hintTier >= 2}
                onClick={onRequestHint}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-amber-400 bg-amber-50 hover:bg-amber-100 disabled:opacity-45 text-amber-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>{hintTier === 0 ? 'Dica (H)' : hintTier === 1 ? 'Mais uma dica (H)' : 'Dicas usadas'}</span>
              </button>
            )}
          </div>

          {/* Prompt Headline */}
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 leading-snug text-balance">
            {question.prompt}
          </h1>

          {/* Multi-tier Visual Pedagogical Hint */}
          {hintTier > 0 && !feedback && (
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-sm text-amber-950 space-y-1">
              <div className="font-semibold">{question.hintTier1}</div>
              {hintTier >= 2 && <div className="text-amber-900">{question.hintTier2}</div>}
            </div>
          )}

          {/* Manipulative / SVG Visual */}
          <QuestionVisualView visual={question.visual} hintTier={hintTier} />

          {/* Interactive Response Zone */}
          <InteractiveChallenge
            question={question}
            feedback={feedback}
            onSubmitChoice={onSubmitChoice}
            onSubmitDirect={onSubmitDirect}
          />

          {/* Pedagogical Feedback Banner */}
          {feedback && (
            <div
              className={`rounded-xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
                feedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'bg-rose-50 border-rose-400 text-rose-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {feedback.isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-0.5">
                  <div className="font-display font-bold text-base flex items-center gap-2">
                    <span>{feedback.message}</span>
                    {feedback.pointsAwarded > 0 && (
                      <span className="font-mono-num text-sm text-emerald-800">+{feedback.pointsAwarded} pts</span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed opacity-90">{feedback.explanation}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onNextQuestion}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#133831] hover:bg-[#0D2923] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>{currentIndex + 1 >= questions.length ? 'Ver Resultado' : 'Próximo Desafio'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Quiet bottom control reminder */}
      <footer className="w-full max-w-5xl mx-auto pt-3 text-center text-xs text-slate-300/80">
        {question.interaction.type === 'choice'
          ? 'Teclas 1–4 para responder · H Dica · M Som · Esc Pausa'
          : 'H Dica · M Som · Esc Pausa'}
      </footer>
    </div>
  );
};
