import React from 'react';
import { useNavigate } from 'react-router-dom';
import { studyAbroadFeatures } from '../../config/studyAbroadFeatures';

export function LearningShortcutGrid() {
  const navigate = useNavigate();

  return (
    <section>
      <h2 className="mb-3 text-lg font-bold text-ink">Công cụ học</h2>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {studyAbroadFeatures.map((item) => (
          <button
            key={item.to}
            onClick={() => navigate(item.to)}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white px-1 py-3 transition-all hover:border-gray-300 hover:shadow-sm active:scale-95"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-ink transition-colors group-hover:bg-brand-50 group-hover:text-brand-600">
              <item.icon className="h-5 w-5" />
            </span>
            <span className="px-0.5 text-center text-[11px] font-semibold leading-tight text-gray-600 sm:text-xs">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
