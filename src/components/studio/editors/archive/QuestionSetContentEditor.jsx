import React from 'react';

export default function QuestionSetContentEditor({ data, onChange }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-sm space-y-2">
      <h3 className="font-bold text-purple-900 text-sm">❓ Question Set İçerik Editörü</h3>
      <p className="text-xs text-gray-500">Question Set içerik alanındasınız.</p>
    </div>
  );
}