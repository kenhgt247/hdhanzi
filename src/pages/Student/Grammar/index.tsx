import React, { useState } from 'react';
import { BookOpen, Search, SearchX, Bookmark } from 'lucide-react';
import { mockGrammarData, GrammarPoint } from '../../../data/grammar';
import { cn } from '../../../lib/utils';

export function GrammarLearning() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'A1' | 'A2' | 'B1' | 'B2'>('All');
  const [savedGrammars, setSavedGrammars] = useState<Set<string>>(new Set());

  const filteredGrammars = mockGrammarData.filter(g => {
    const matchSearch = g.title.includes(searchTerm) || g.explanation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLevel = selectedLevel === 'All' || g.level === selectedLevel;
    return matchSearch && matchLevel;
  });

  const toggleSave = (id: string) => {
    const newSet = new Set(savedGrammars);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSavedGrammars(newSet);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-20">
      <header className="px-4 py-4 md:py-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
          <BookOpen className="text-purple-600" /> Ngữ pháp
        </h1>
        <p className="text-sm text-gray-500 mt-2">Học và tra cứu điểm ngữ pháp theo cấp độ.</p>
      </header>

      {/* Toggles */}
      <div className="px-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm ngữ pháp..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none shadow-sm"
          />
        </div>

        {/* Level Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {['All', 'A1', 'A2', 'B1', 'B2'].map(level => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level as typeof selectedLevel)}
              className={cn(
                "px-5 py-2 rounded-2xl font-bold text-sm whitespace-nowrap transition-all",
                selectedLevel === level 
                  ? "bg-purple-600 text-white shadow-md shadow-purple-200" 
                  : "bg-white text-gray-600 border border-gray-100 hover:bg-gray-50"
              )}
            >
              {level === 'All' ? 'Tất cả' : `Band ${level}`}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-4">
        {filteredGrammars.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-10 bg-white rounded-3xl border border-gray-100 text-gray-400">
            <SearchX className="w-10 h-10 mb-2 opacity-50" />
            <p className="font-bold">Không tìm thấy kết quả.</p>
          </div>
        ) : (
          filteredGrammars.map((grammar) => (
            <div key={grammar.id} className="bg-white rounded-[2rem] border border-gray-100 p-5 sm:p-6 shadow-sm overflow-hidden">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="inline-block px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-[10px] font-black tracking-widest mb-2">
                    BAND {grammar.level}
                  </div>
                  <h2 className="text-2xl font-black text-gray-900 mb-1">{grammar.title}</h2>
                  <p className="text-sm font-bold text-gray-500 tracking-wider">Cấu trúc: <span className="text-purple-600 font-mono text-xs">{grammar.structure}</span></p>
                </div>
                <button 
                  onClick={() => toggleSave(grammar.id)}
                  className="p-2 hover:bg-gray-50 rounded-full transition-colors"
                >
                  <Bookmark className={cn("w-6 h-6", savedGrammars.has(grammar.id) ? "fill-purple-600 text-purple-600" : "text-gray-300")} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-sm text-gray-700 leading-relaxed font-medium">{grammar.explanation}</p>
                  <div className="mt-2 text-xs text-gray-500 italic">Ý nghĩa: {grammar.meaning}</div>
                </div>

                <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Ví dụ</h4>
                  <div className="space-y-3">
                    {grammar.examples.map((ex, idx) => (
                      <div key={idx} className="border-l-2 border-purple-200 pl-3">
                        <p className="text-gray-900 font-bold text-base">{ex.chinese}</p>
                        <p className="text-purple-600 text-xs font-mono my-0.5">{ex.pinyin}</p>
                        <p className="text-gray-500 text-sm">{ex.vietnamese}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
