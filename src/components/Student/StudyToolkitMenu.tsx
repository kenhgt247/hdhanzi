import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { studyAbroadFeatures } from '../../config/studyAbroadFeatures';

export function StudyToolkitMenu() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-black text-gray-900">Hành trang du học</h2>
        <button onClick={() => navigate('/student/profile')} className="text-blue-600 text-sm font-semibold hover:underline">
           Xem tất cả
        </button>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-x-2 gap-y-4">
        {studyAbroadFeatures.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => navigate(item.to)}
            className="flex flex-col items-center gap-2 cursor-pointer group active:scale-95 transition-transform"
          >
            <div className={cn("flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full shadow-sm group-hover:shadow-md transition-shadow", item.bg, item.text)}>
              <item.icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-center text-gray-600 group-hover:text-gray-900 leading-tight">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
