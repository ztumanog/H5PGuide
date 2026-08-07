export function validateSingleChoice(
  question,
  answers
) {
  const errors = [];

  if (!question.trim()) {
    errors.push("Soru kökü boş olamaz.");
  }

  if (answers.length < 2) {
    errors.push("En az iki seçenek gerekir.");
  }

  if (!answers.some((a) => a.correct)) {
    errors.push("Bir doğru cevap seçmelisiniz.");
  }

  if (
    answers.some((a) => !a.text.trim())
  ) {
    errors.push(
      "Boş seçenek bırakılamaz."
    );
  }

  return errors;
}