import React from 'react';
import { GeometryFigureId, QuestionVisual } from '../../types/game';
import { Apple, Bike, BookOpen, Star } from 'lucide-react';

interface Props {
  visual: QuestionVisual;
  hintTier: number;
}

function MabBlocksVisual({ hundreds, tens, ones }: { hundreds: number; tens: number; ones: number }) {
  return (
    <div className="flex flex-wrap items-end justify-center gap-5 rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
      {hundreds > 0 && (
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {Array.from({ length: hundreds }).map((_, i) => (
              <div
                key={i}
                className="w-14 h-14 rounded-md bg-emerald-600 border-2 border-emerald-800 shadow-sm grid grid-cols-5 grid-rows-5 p-0.5 gap-px"
                aria-label="Placa de 100"
              >
                {Array.from({ length: 25 }).map((__, c) => (
                  <div key={c} className="bg-emerald-400/50 rounded-[1px]" />
                ))}
              </div>
            ))}
          </div>
          <span className="text-xs font-semibold text-emerald-900 font-mono-num">{hundreds} × 100</span>
        </div>
      )}

      {tens > 0 && (
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-end gap-1">
            {Array.from({ length: tens }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-14 rounded-[3px] bg-sky-600 border border-sky-800 shadow-sm flex flex-col justify-between py-0.5 px-px"
                aria-label="Barra de 10"
              >
                {Array.from({ length: 5 }).map((__, c) => (
                  <div key={c} className="h-1.5 w-full bg-sky-300/60 rounded-[1px]" />
                ))}
              </div>
            ))}
          </div>
          <span className="text-xs font-semibold text-sky-900 font-mono-num">{tens} × 10</span>
        </div>
      )}

      {ones > 0 && (
        <div className="flex flex-col items-center gap-1.5">
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: ones }).map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-[3px] bg-amber-400 border border-amber-700 shadow-sm"
                aria-label="Cubo de 1"
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-amber-900 font-mono-num">{ones} × 1</span>
        </div>
      )}
    </div>
  );
}

function AnalogClockSvg({ hours, minutes, showGuide }: { hours: number; minutes: number; showGuide: boolean }) {
  const minuteAngle = minutes * 6;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 200 200" className="w-44 h-44 drop-shadow-sm" role="img" aria-label="Relógio analógico">
        <circle cx="100" cy="100" r="92" fill="#D97706" stroke="#78350F" strokeWidth="4" />
        <circle cx="100" cy="100" r="82" fill="#FFFDF8" stroke="#92400E" strokeWidth="2" />

        {Array.from({ length: 60 }).map((_, idx) => {
          const isHour = idx % 5 === 0;
          const angle = (idx * 6 * Math.PI) / 180;
          const rOuter = 77;
          const rInner = isHour ? 68 : 73;
          return (
            <line
              key={idx}
              x1={100 + rInner * Math.sin(angle)}
              y1={100 - rInner * Math.cos(angle)}
              x2={100 + rOuter * Math.sin(angle)}
              y2={100 - rOuter * Math.cos(angle)}
              stroke={isHour ? '#1E293B' : '#94A3B8'}
              strokeWidth={isHour ? 2.5 : 1.2}
              strokeLinecap="round"
            />
          );
        })}

        {Array.from({ length: 12 }).map((_, i) => {
          const num = i === 0 ? 12 : i;
          const angle = (i * 30 * Math.PI) / 180;
          const r = 57;
          return (
            <text
              key={num}
              x={100 + r * Math.sin(angle)}
              y={100 - r * Math.cos(angle)}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="14"
              fontWeight="700"
              fill="#1E293B"
              fontFamily="Outfit, sans-serif"
            >
              {num}
            </text>
          );
        })}

        {/* Hour hand (short, coral-red) */}
        <line
          x1="100"
          y1="100"
          x2={100 + 42 * Math.sin((hourAngle * Math.PI) / 180)}
          y2={100 - 42 * Math.cos((hourAngle * Math.PI) / 180)}
          stroke="#DC2626"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Minute hand (long, deep teal/slate) */}
        <line
          x1="100"
          y1="100"
          x2={100 + 64 * Math.sin((minuteAngle * Math.PI) / 180)}
          y2={100 - 64 * Math.cos((minuteAngle * Math.PI) / 180)}
          stroke="#0F766E"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <circle cx="100" cy="100" r="5.5" fill="#1E293B" />
      </svg>

      {showGuide && (
        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1.5 rounded-sm bg-red-600 inline-block" /> Ponteiro pequeno: Horas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-1 rounded-sm bg-teal-700 inline-block" /> Ponteiro grande: Minutos
          </span>
        </div>
      )}
    </div>
  );
}

function GeometryFigureSvg({ figureId }: { figureId: GeometryFigureId }) {
  return (
    <div className="flex items-center justify-center rounded-xl bg-[#F2EDE2] p-5 border border-[#DED5C3]">
      <svg viewBox="0 0 180 140" className="w-44 h-36" role="img" aria-label={figureId}>
        {figureId === 'pentagono' && (
          <polygon
            points="90,14 148,56 126,124 54,124 32,56"
            fill="#F59E0B"
            fillOpacity="0.25"
            stroke="#B45309"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}
        {figureId === 'hexagono' && (
          <g>
            <polygon
              points="90,14 142,44 142,102 90,130 38,102 38,44"
              fill="#10B981"
              fillOpacity="0.22"
              stroke="#047857"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {[
              [90, 14],
              [142, 44],
              [142, 102],
              [90, 130],
              [38, 102],
              [38, 44]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5" fill="#047857" />
            ))}
          </g>
        )}
        {figureId === 'cubo' && (
          <g stroke="#78350F" strokeWidth="3" strokeLinejoin="round">
            <polygon points="45,45 95,22 145,45 95,68" fill="#FDE68A" />
            <polygon points="45,45 95,68 95,122 45,99" fill="#F59E0B" />
            <polygon points="145,45 95,68 95,122 145,99" fill="#D97706" />
          </g>
        )}
        {figureId === 'paralelepipedo' && (
          <g stroke="#1E3A8A" strokeWidth="3" strokeLinejoin="round">
            <polygon points="24,52 98,26 156,48 82,74" fill="#BAE6FD" />
            <polygon points="24,52 82,74 82,118 24,96" fill="#38BDF8" />
            <polygon points="156,48 82,74 82,118 156,92" fill="#0284C7" />
          </g>
        )}
        {figureId === 'piramide' && (
          <g stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round">
            <polygon points="90,16 34,104 94,124" fill="#FB923C" />
            <polygon points="90,16 94,124 146,98" fill="#EA580C" />
          </g>
        )}
        {figureId === 'cilindro' && (
          <g stroke="#065F46" strokeWidth="3">
            <path d="M52,38 L52,104 A38,14 0 0,0 128,104 L128,38 Z" fill="#34D399" />
            <ellipse cx="90" cy="38" rx="38" ry="14" fill="#A7F3D0" />
            <path d="M52,104 A38,14 0 0,0 128,104" fill="none" stroke="#065F46" strokeWidth="3" />
          </g>
        )}
      </svg>
    </div>
  );
}

function MeasureObjectSvg({ objectKey }: { objectKey: string }) {
  return (
    <div className="flex items-center justify-center rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
      <svg viewBox="0 0 180 100" className="w-44 h-24" role="img" aria-label={objectKey}>
        {objectKey === 'lapis' && (
          <g transform="translate(20,38)">
            <rect x="0" y="4" width="110" height="18" rx="2" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
            <rect x="-10" y="4" width="14" height="18" rx="3" fill="#FDA4AF" stroke="#78350F" strokeWidth="2.5" />
            <polygon points="110,4 134,13 110,22" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
            <polygon points="124,9.5 134,13 124,16.5" fill="#1E293B" />
          </g>
        )}
        {objectKey === 'garrafa' && (
          <g transform="translate(68,8)">
            <rect x="14" y="0" width="16" height="10" rx="2" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <path d="M14,10 L8,26 L8,78 C8,82 11,84 15,84 L29,84 C33,84 36,82 36,78 L36,26 L30,10 Z" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="2.5" />
            <rect x="10" y="42" width="24" height="32" rx="2" fill="#38BDF8" fillOpacity="0.55" />
          </g>
        )}
        {objectKey === 'mochila' && (
          <g transform="translate(55,10)">
            <path d="M18,16 C18,6 52,6 52,16" fill="none" stroke="#7C2D12" strokeWidth="4" />
            <rect x="10" y="16" width="50" height="66" rx="14" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" />
            <rect x="18" y="46" width="34" height="26" rx="6" fill="#FDBA74" stroke="#7C2D12" strokeWidth="2.5" />
          </g>
        )}
        {objectKey === 'campo' && (
          <g transform="translate(20,12)">
            <rect x="0" y="0" width="140" height="76" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
            <line x1="70" y1="0" x2="70" y2="76" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="70" cy="38" r="14" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="0" y="20" width="18" height="36" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="122" y="20" width="18" height="36" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}
      </svg>
    </div>
  );
}

export const QuestionVisualView: React.FC<Props> = ({ visual, hintTier }) => {
  if (visual.type === 'none') return null;

  switch (visual.type) {
    case 'mab-display':
      return <MabBlocksVisual hundreds={visual.hundreds} tens={visual.tens} ones={visual.ones} />;

    case 'compare-cards':
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6 py-2">
          <div className="px-5 py-4 rounded-xl bg-[#F2EDE2] border-2 border-[#D6CBB8] text-2xl sm:text-3xl font-bold font-display text-slate-900 font-mono-num">
            {visual.leftLabel}
          </div>
          <div className="w-12 h-12 rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 flex items-center justify-center text-xl font-bold text-amber-800">
            ?
          </div>
          <div className="px-5 py-4 rounded-xl bg-[#F2EDE2] border-2 border-[#D6CBB8] text-2xl sm:text-3xl font-bold font-display text-slate-900 font-mono-num">
            {visual.rightLabel}
          </div>
        </div>
      );

    case 'sequence-stones':
      return (
        <div className="flex flex-col items-center gap-2 py-2">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {visual.values.map((val, idx) => (
              <React.Fragment key={idx}>
                <div
                  className={`min-w-[60px] h-14 px-3 rounded-xl flex items-center justify-center text-xl font-bold font-mono-num border-2 ${
                    val === null
                      ? 'bg-amber-100 border-dashed border-amber-600 text-amber-900'
                      : 'bg-[#F2EDE2] border-[#C9BEA9] text-slate-900'
                  }`}
                >
                  {val === null ? '?' : val}
                </div>
                {idx < visual.values.length - 1 && (
                  <span className="text-slate-400 font-bold text-sm" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
          {hintTier >= 1 && (
            <span className="text-xs font-semibold text-teal-800">{visual.stepHint}</span>
          )}
        </div>
      );

    case 'parity-pair':
      if (hintTier < 1) return null;
      return (
        <div className="flex items-center justify-center gap-2 py-2">
          <div className="rounded-xl bg-[#F2EDE2] px-4 py-2.5 border border-[#DED5C3] flex items-center gap-3 text-xs text-slate-700 font-medium">
            <span>Exemplo visual: o 6 faz 3 pares certos (par), o 7 deixa 1 sozinho (ímpar)</span>
          </div>
        </div>
      );

    case 'crate-array':
      return (
        <div className="flex flex-col items-center gap-2 rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
          <div className="flex flex-col gap-1.5">
            {Array.from({ length: visual.rows }).map((_, r) => (
              <div
                key={r}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${
                  hintTier >= 1 && r === 0 ? 'bg-amber-200/70' : ''
                }`}
              >
                {Array.from({ length: visual.cols }).map((__, c) => (
                  <div
                    key={c}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-amber-600 border-2 border-amber-900 shadow-xs flex items-center justify-center"
                  >
                    <div className="w-3.5 h-3.5 border border-amber-300/60 rounded-[2px]" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );

    case 'number-jump': {
      const target = visual.operation === '+' ? visual.start + visual.delta : visual.start - visual.delta;
      return (
        <div className="flex items-center justify-center rounded-xl bg-[#F2EDE2] px-4 py-4 border border-[#DED5C3]">
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="px-3.5 py-2 rounded-lg bg-white border border-[#D4CBB8] font-mono-num font-bold text-lg text-slate-900">
              {visual.start}
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-teal-800 font-mono-num">
                {visual.operation}{visual.delta}
              </span>
              <svg viewBox="0 0 80 24" className="w-20 h-6" aria-hidden="true">
                <path
                  d="M6,20 Q40,0 74,18"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <polygon points="74,18 67,13 70,21" fill="#0F766E" />
              </svg>
            </div>
            <div className="px-4 py-2 rounded-lg bg-amber-100 border-2 border-dashed border-amber-600 font-mono-num font-bold text-lg text-amber-900">
              {hintTier >= 2 ? target - (visual.operation === '+' ? 10 : -10) + '…' : '?'}
            </div>
          </div>
        </div>
      );
    }

    case 'fraction-display':
      if (visual.shape === 'bar') {
        return (
          <div className="flex justify-center py-2">
            <div className="flex w-64 h-16 rounded-xl overflow-hidden border-2 border-slate-800 bg-white shadow-xs">
              {Array.from({ length: visual.totalParts }).map((_, idx) => (
                <div
                  key={idx}
                  className={`flex-1 border-r last:border-r-0 border-slate-800 ${
                    idx < visual.shadedParts ? 'bg-amber-500' : 'bg-[#FAF6EE]'
                  }`}
                />
              ))}
            </div>
          </div>
        );
      }
      return (
        <div className="flex justify-center py-1">
          <svg viewBox="0 0 120 120" className="w-32 h-32">
            {Array.from({ length: visual.totalParts }).map((_, idx) => {
              const startAngle = (idx * 2 * Math.PI) / visual.totalParts - Math.PI / 2;
              const endAngle = ((idx + 1) * 2 * Math.PI) / visual.totalParts - Math.PI / 2;
              const r = 52;
              const x1 = 60 + r * Math.cos(startAngle);
              const y1 = 60 + r * Math.sin(startAngle);
              const x2 = 60 + r * Math.cos(endAngle);
              const y2 = 60 + r * Math.sin(endAngle);
              const largeArc = 2 * Math.PI / visual.totalParts > Math.PI ? 1 : 0;
              return (
                <path
                  key={idx}
                  d={`M 60 60 L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                  fill={idx < visual.shadedParts ? '#F59E0B' : '#FAF6EE'}
                  stroke="#1E293B"
                  strokeWidth="2.5"
                />
              );
            })}
          </svg>
        </div>
      );

    case 'analog-clock':
      return <AnalogClockSvg hours={visual.hours} minutes={visual.minutes} showGuide={hintTier >= 1} />;

    case 'geometry-figure':
      return <GeometryFigureSvg figureId={visual.figureId} />;

    case 'measure-object':
      return <MeasureObjectSvg objectKey={visual.objectKey} />;

    case 'bar-chart': {
      const maxVal = Math.max(...visual.bars.map((b) => b.value), 10);
      return (
        <div className="rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
          <div className="text-xs font-bold text-slate-700 mb-3 text-center">{visual.title}</div>
          <div className="flex items-end justify-around gap-3 h-36 px-2 border-b-2 border-slate-700 pb-1">
            {visual.bars.map((bar) => {
              const heightPct = Math.round((bar.value / maxVal) * 100);
              return (
                <div key={bar.label} className="flex flex-col items-center justify-end h-full flex-1 max-w-[72px]">
                  <span className="text-xs font-bold font-mono-num text-slate-800 mb-1">{bar.value}</span>
                  <div
                    className="w-full rounded-t-md border-2 border-slate-800/80 transition-transform duration-200"
                    style={{ height: `${Math.max(heightPct, 12)}%`, backgroundColor: bar.color }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-around gap-3 pt-1.5 px-2">
            {visual.bars.map((bar) => (
              <div key={bar.label} className="flex-1 max-w-[72px] text-center text-xs font-semibold text-slate-800 truncate">
                {bar.label}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'pictogram': {
      const renderIcon = (idx: number) => {
        const cls = 'w-5 h-5';
        switch (visual.iconType) {
          case 'bike':
            return <Bike key={idx} className={`${cls} text-sky-700`} />;
          case 'star':
            return <Star key={idx} className={`${cls} text-amber-500 fill-amber-400`} />;
          case 'apple':
            return <Apple key={idx} className={`${cls} text-red-600 fill-red-500`} />;
          default:
            return <BookOpen key={idx} className={`${cls} text-emerald-700`} />;
        }
      };

      return (
        <div className="rounded-xl bg-[#F2EDE2] p-4 border border-[#DED5C3]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-[#D8CEBC]">
            <span className="text-xs font-bold text-slate-800">{visual.title}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900">
              {renderIcon(99)}
              <span>= {visual.scale} unidades</span>
            </span>
          </div>
          <div className="space-y-2">
            {visual.rows.map((row) => (
              <div key={row.label} className="flex items-center gap-3 bg-white/80 rounded-lg px-3 py-2 border border-[#E2D9C8]">
                <span className="w-28 text-xs sm:text-sm font-semibold text-slate-800 shrink-0">{row.label}</span>
                <div className="flex flex-wrap items-center gap-2">
                  {Array.from({ length: row.icons }).map((_, idx) => renderIcon(idx))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};
