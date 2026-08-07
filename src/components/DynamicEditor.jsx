import React from 'react';
import DialogCardsEditor from './editors/DialogCardsEditor';
import MultipleChoiceEditor from './editors/MultipleChoiceEditor';

/**
 * DynamicEditor
 * contentType türüne göre ilgili gerçek H5P Editörünü render eder.
 */
export default function DynamicEditor({ section, onChange }) {
  if (!section) {
    return (
      <div className="p-8 text-center text-gray-400 text-xs">
        Düzenlemek için sol taraftan bir H5P bölümü seçin.
      </div>
    );
  }

  const handleDataChange = (newData) => {
    if (onChange) {
      onChange(section.id, newData);
    }
  };

  switch (section.contentType) {
    case 'dialog-cards':
      return <DialogCardsEditor data={section.data} onChange={handleDataChange} />;

    case 'multiple-choice':
      return <MultipleChoiceEditor data={section.data} onChange={handleDataChange} />;

    case 'flash-cards':
      return (
        <div className="p-6 text-center border-2 border-dashed border-purple-200 rounded-xl bg-purple-50 text-purple-700 text-xs space-y-2">
          <div className="text-2xl">🃏</div>
          <div className="font-bold">Flash Cards Editörü</div>
          <p>Flash Cards editörü hazırlanıyor...</p>
        </div>
      );

    default:
      return (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs">
          ⚠️ <strong>{section.contentType}</strong> için özel editör bileşeni henüz eklenmedi.
        </div>
      );
  }
}