import React from 'react';
import { X } from 'lucide-react';
import { ISLANDS } from '../../data/curriculum';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CurriculumModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="curriculum-title"
    >
      <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#FCFBF7] text-slate-900 border border-[#D8CEBC] shadow-2xl p-6 sm:p-8 animate-pop-in">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DEC9]">
          <div>
            <h2 id="curriculum-title" className="text-2xl font-display font-bold text-slate-900">
              Aprendizagens Essenciais · 2.º Ano
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Alinhamento pedagógico dos desafios com o programa oficial de Matemática do 2.º ano do Ensino Básico.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5">
          {ISLANDS.map((island) => (
            <div key={island.id} className="rounded-xl bg-[#F4EFE4] p-4 border border-[#DFD5C3] space-y-2.5">
              <div className="flex items-center gap-3">
                <img
                  src={island.imagePath}
                  alt={island.islandName}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-lg object-cover border border-black/15 shrink-0"
                />
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">{island.title}</h3>
                  <div className="text-xs text-slate-600">{island.islandName}</div>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed list-disc pl-4">
                {island.essentials.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#133831] hover:bg-[#0D2923] text-white font-bold text-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
