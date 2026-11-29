"use client";
import { sanitizeHTML } from '@/utils/sanitize';
import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

export default function QuizExercise({ data, themeColor = "#0f766e", themeBg: propThemeBg = "bg-teal-900" }) {
  const [selectedOption, setSelectedOption] = useState(null);

  if (!data || !Array.isArray(data.options)) return null;

  const themeBg = data.themeBg || propThemeBg;
  const selectedObj = data.options.find((o) => o.id === selectedOption);
  const selectedIsCorrect = Boolean(selectedObj?.isCorrect ?? selectedObj?.correct);

  return (
    <div className={`${themeBg} text-white p-8 md:p-12 rounded-3xl shadow-xl`}>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <h3 className="text-2xl font-bold">{data.title}</h3>
        {selectedOption !== null && !selectedIsCorrect && (
          <button
            type="button"
            onClick={() => setSelectedOption(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Intentar de nuevo
          </button>
        )}
      </div>

      {data.description && (
        <p className="text-white/80 mb-8" dangerouslySetInnerHTML={{ __html: sanitizeHTML(data.description) }} />
      )}

      <div className="space-y-4">
        {data.options.map((opt, idx) => {
          const optionIsCorrect = Boolean(opt.isCorrect ?? opt.correct);
          const feedbackText = opt.feedback || opt.reason || '';
          const isSelected = selectedOption === opt.id;
          const isCorrect = isSelected && optionIsCorrect;
          const isWrong = isSelected && !optionIsCorrect;

          let btnClass =
            "w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 ";

          if (!selectedOption) {
            btnClass += "border-white/20 hover:border-white/50 bg-white/5 cursor-pointer";
          } else if (isCorrect) {
            btnClass += "border-emerald-400 bg-emerald-500/20";
          } else if (isWrong) {
            btnClass += "border-rose-400 bg-rose-500/20";
          } else {
            btnClass += "border-white/10 opacity-50";
          }

          return (
            <div key={opt.id || idx} className="space-y-3">
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => !selectedOption && setSelectedOption(opt.id)}
                className={btnClass}
                disabled={selectedOption !== null}
              >
                <span className="font-bold text-lg">{opt.text}</span>
                {isCorrect && <CheckCircle2 className="text-emerald-400 w-6 h-6 shrink-0" aria-hidden="true" />}
                {isWrong && <XCircle className="text-rose-400 w-6 h-6 shrink-0" aria-hidden="true" />}
              </button>

              {isSelected && feedbackText && (
                <div
                  role="status"
                  className={`p-4 rounded-xl text-sm font-medium border ${
                    isCorrect
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-100'
                      : 'bg-rose-500/20 border-rose-400/40 text-rose-100'
                  }`}
                >
                  <strong className="block mb-1 uppercase tracking-wider text-xs">
                    {isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta'}
                  </strong>
                  {feedbackText}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
