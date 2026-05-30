import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { studyAbroadFeatures } from '../../config/studyAbroadFeatures';

export function LearningShortcutGrid() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 p-5 shadow-sm overflow-hidden">
      <div className="pb-4">
        <h3 className="font-black text-gray-900 text-lg">Hành trang du học</h3>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-4 gap-y-6">
        {studyAbroadFeatures.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => navigate(item.to)}
            className="flex flex-col items-center gap-2 cursor-pointer group active:scale-95 transition-transform"
          >
            <div className={cn("flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-3xl shadow-sm group-hover:shadow-md transition-shadow", item.bg, item.text)}>
              <item.icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-center text-gray-600 group-hover:text-gray-900 leading-tight px-1">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
