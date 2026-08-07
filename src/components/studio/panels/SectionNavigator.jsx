import React from 'react';

export default function SectionNavigator({ sections = [], activeSectionId, onSelect }) {
  const getIcon = (type) => {
    switch (type) {
      case 'dialog-cards': return '🎴';
      case 'multiple-choice': return '☑️';
      case 'flash-cards': return '🃏';
      default: return '📄';
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3 font-sans">
      <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
        <span>📚</span> H5P Bölümleri
      </h3>

      <div className="space-y-2">
        {sections.map((sec, idx) => {
          const isActive = sec.id === activeSectionId;
          return (
            <button
              key={sec.id}
              onClick={() => onSelect(sec.id)}
              className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                isActive
                  ? 'border-red-500 bg-red-50/50 text-red-900 shadow-sm font-bold'
                  : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span className="text-base">{getIcon(sec.contentType)}</span>
                <div className="truncate">
                  <div className="truncate">{sec.title}</div>
                  <div className="text-[10px] text-gray-400 font-normal">{sec.contentType}</div>
                </div>
              </div>
              <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono">
                #{idx + 1}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}