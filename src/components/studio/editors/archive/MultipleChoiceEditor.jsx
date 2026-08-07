import React from 'react';

/**
 * Gerçek Multiple Choice H5P Editörü
 */
export default function MultipleChoiceEditor({ data = {}, onChange }) {
  const answers = data.answers || [];

  const handleQuestionChange = (e) => {
    onChange({ ...data, question: e.target.value });
  };

  const handleAnswerChange = (index, text) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = { ...updatedAnswers[index], text };
    onChange({ ...data, answers: updatedAnswers });
  };

  const handleSetCorrect = (index) => {
    const updatedAnswers = answers.map((ans, idx) => ({
      ...ans,
      correct: idx === index
    }));
    onChange({ ...data, answers: updatedAnswers });
  };

  const handleAddAnswer = () => {
    const newAns = { text: '', correct: false };
    onChange({ ...data, answers: [...answers, newAns] });
  };

  const handleRemoveAnswer = (index) => {
    const updatedAnswers = answers.filter((_, idx) => idx !== index);
    onChange({ ...data, answers: updatedAnswers });
  };

  return (
    <div className="space-y-5 font-sans">
      <div className="border-b pb-3 flex items-center justify-between">
        <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
          <span>☑️</span> Multiple Choice Editörü
        </h3>
        <span className="text-xs px-2.5 py-1 bg-blue-100 text-blue-700 font-bold rounded-full">
          H5P.MultiChoice 1.16
        </span>
      </div>

      {/* Soru Metni */}
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-1">Soru Metni</label>
        <textarea
          rows={3}
          value={data.question || ''}
          onChange={handleQuestionChange}
          placeholder="Sorunuzu buraya yazın..."
          className="w-full border border-gray-300 rounded-lg p-2.5 text-xs outline-none focus:border-red-500 font-medium resize-none"
        />
      </div>

      {/* Seçenekler */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-gray-700">Seçenekler ve Doğru Yanıt</label>
          <button
            type="button"
            onClick={handleAddAnswer}
            className="text-xs px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors flex items-center gap-1 shadow-sm"
          >
            ➕ Şık Ekle
          </button>
        </div>

        {answers.map((ans, idx) => (
          <div key={idx} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg bg-gray-50">
            <input
              type="radio"
              name="correctAnswer"
              checked={ans.correct || false}
              onChange={() => handleSetCorrect(idx)}
              className="w-4 h-4 text-red-600 cursor-pointer accent-red-600"
              title="Doğru Cevap Olarak İşaretle"
            />
            <input
              type="text"
              value={ans.text || ''}
              onChange={(e) => handleAnswerChange(idx, e.target.value)}
              placeholder={`Şık ${String.fromCharCode(65 + idx)}`}
              className="flex-1 border border-gray-300 rounded-md p-2 text-xs bg-white outline-none focus:border-red-500"
            />
            {answers.length > 2 && (
              <button
                type="button"
                onClick={() => handleRemoveAnswer(idx)}
                className="text-xs text-red-500 hover:text-red-700 px-2 font-bold"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}