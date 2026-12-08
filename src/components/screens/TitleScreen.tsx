import React, { useEffect, useState } from 'react';
import { BookOpen, Compass, Play, Volume2, VolumeX } from 'lucide-react';
import { ISLANDS, TITLE_BACKDROP_PATH } from '../../data/curriculum';
import { DifficultyMode, ExpeditionMode } from '../../types/game';

interface Props {
  isModalOpen: boolean;
  selectedMode: ExpeditionMode;
  selectedDifficulty: DifficultyMode;
  isMuted: boolean;
  onSelectMode: (mode: ExpeditionMode) => void;
  onSelectDifficulty: (diff: DifficultyMode) => void;
  onToggleMute: () => void;
  onStartGame: () => void;
  onOpenCurriculum: () => void;
}

export const TitleScreen: React.FC<Props> = ({
  isModalOpen,
  selectedMode,
  selectedDifficulty,
  isMuted,
  onSelectMode,
  onSelectDifficulty,
  onToggleMute,
  onStartGame,
  onOpenCurriculum
}) => {
  const [backdropError, setBackdropError] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'BUTTON' || tag === 'INPUT') return;
        e.preventDefault();
        onStartGame();
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onToggleMute();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, onStartGame, onToggleMute]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#133831] text-white flex flex-col justify-between">
      {/* Illustrated Key-Art Backdrop */}
      {!backdropError ? (
        <img
          src={TITLE_BACKDROP_PATH}
          alt="Mapa ilustrado do arquipélago Ilha dos Números"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#133831] via-[#1B4D43] to-[#0E2B25]" />
      )}

      {/* Measured contrast scrim so left typography and bottom island dock are >= 7:1 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(13, 39, 34, 0.94) 0%, rgba(13, 39, 34, 0.80) 44%, rgba(13, 39, 34, 0.25) 100%)'
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(10, 31, 27, 0.96) 0%, rgba(10, 31, 27, 0) 100%)'
        }}
      />

      {/* Top minimal utility corner (audio + curriculum guide) */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-200/90">
          <span>2.º Ano · Ensino Básico</span>
          <span aria-hidden="true">/</span>
          <span>Aprendizagens Essenciais</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCurriculum}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>Objetivos Curriculares</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors shrink-0"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
          </button>
        </div>
      </div>

      {/* Main Hero Lockup over Calm Left Space */}
      <div className="relative z-10 flex-1 flex items-center px-6 sm:px-10 py-6">
        <div className="max-w-xl space-y-6">
          {/* Bespoke Inline SVG Title Lockup */}
          <div className="space-y-3">
            <svg viewBox="0 0 460 112" className="w-full max-w-[440px] h-auto" role="img" aria-label="Ilha dos Números">
              <g transform="translate(0, 12)">
                <circle cx="42" cy="42" r="36" fill="#F59E0B" fillOpacity="0.18" stroke="#FBBF24" strokeWidth="2.5" />
                <path d="M42 14 L49 35 L70 42 L49 49 L42 70 L35 49 L14 42 L35 35 Z" fill="#FBBF24" />
                <circle cx="42" cy="42" r="6" fill="#133831" />
              </g>
              <text
                x="96"
                y="50"
                fill="#FFFFFF"
                fontFamily="Outfit, sans-serif"
                fontWeight="800"
                fontSize="44"
                letterSpacing="-0.02em"
              >
                Ilha dos Números
              </text>
              <text
                x="98"
                y="84"
                fill="#FDE68A"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="600"
                fontSize="18"
              >
                Expedição Matemática do 2.º Ano
              </text>
            </svg>
            <p className="text-sm sm:text-base text-slate-100/90 leading-relaxed max-w-md">
              Explora quatro ilhas com desafios práticos de números até 1000, tabuadas, frações, relógio, moedas de euro e gráficos.
            </p>
          </div>

          {/* Difficulty / Rhythm Selector */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-amber-200/90">Ritmo da aventura</div>
            <div className="inline-flex p-1 rounded-xl bg-black/30 border border-white/15 gap-1">
              <button
                type="button"
                onClick={() => onSelectDifficulty('explorador')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedDifficulty === 'explorador'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Modo Explorador (Com dicas livres)
              </button>
              <button
                type="button"
                onClick={() => onSelectDifficulty('desafio')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedDifficulty === 'desafio'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Modo Desafio (3 Escudos)
              </button>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onStartGame}
              className="min-h-[54px] px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base sm:text-lg inline-flex items-center gap-2.5 shadow-lg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>Começar Expedição</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Island Selector Dock & Flat Control Hint */}
      <div className="relative z-10 px-6 sm:px-10 pb-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {/* Complete Expedition Card */}
          <button
            type="button"
            onClick={() => onSelectMode('todas')}
            className={`text-left p-3 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-2 min-h-[88px] cursor-pointer ${
              selectedMode === 'todas'
                ? 'bg-[#FCFBF7] text-slate-900 border-amber-400 shadow-md'
                : 'bg-[#0D2B25]/85 text-white border-white/15 hover:border-white/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-amber-400/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                <Compass className={`w-5 h-5 ${selectedMode === 'todas' ? 'text-amber-700' : 'text-amber-300'}`} />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm truncate">Todas as Ilhas</div>
                <div className={`text-xs ${selectedMode === 'todas' ? 'text-slate-600' : 'text-slate-300'}`}>
                  12 desafios
                </div>
              </div>
            </div>
          </button>

          {/* 4 Curriculum Islands */}
          {ISLANDS.map((island) => {
            const active = selectedMode === island.id;
            return (
              <button
                key={island.id}
                type="button"
                onClick={() => onSelectMode(island.id)}
                className={`text-left p-3 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-2 min-h-[88px] cursor-pointer ${
                  active
                    ? 'bg-[#FCFBF7] text-slate-900 border-amber-400 shadow-md'
                    : 'bg-[#0D2B25]/85 text-white border-white/15 hover:border-white/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {!failedThumbs[island.id] ? (
                    <img
                      src={island.imagePath}
                      alt={island.islandName}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedThumbs((p) => ({ ...p, [island.id]: true }))}
                      className="w-10 h-10 rounded-lg object-cover border border-black/15 shrink-0"
                    />
                  ) : (
                    <div
                      className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center font-bold text-white"
                      style={{ backgroundColor: island.accentColor }}
                    >
                      {island.shortLabel.slice(0, 2)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm truncate">{island.shortLabel}</div>
                    <div className={`text-xs truncate ${active ? 'text-slate-600' : 'text-slate-300'}`}>
                      {island.islandName} · 8 desafios
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Single flat control-hint line */}
        <div className="text-xs text-slate-300/90 text-center sm:text-left">
          Clica ou usa as teclas 1–4 para responder · H Dica · M Som · Esc Pausa
        </div>
      </div>
    </div>
  );
};
