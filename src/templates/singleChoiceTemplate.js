export function generateSingleChoiceTemplate(context = {}) {
  const {
    title = "Çoktan Seçmeli Soru",
    metadata = {},
    content,
    question,
    answers,
    pedagogicalContext = {}
  } = context;

  const defaultContent = {
    question: "Örnek soru",
    answers: [
      { text: "Doğru cevap", correct: true },
      { text: "Yanlış cevap", correct: false },
      { text: "Yanlış cevap", correct: false }
    ]
  };

  return {
    activityType: "singleChoice",
    title,
    metadata,
    content: content || (question || answers ? { question, answers } : defaultContent),
    pedagogicalContext
  };
}
