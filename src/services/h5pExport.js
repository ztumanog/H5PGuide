import {
  DEFAULT_AUTHOR,
  DEFAULT_LICENSE
} from "./metadata.js";

export function buildSingleChoiceH5P(
  question,
  answers,
  options = {}
) {
  const content = {
    question: `<p>${question}</p>`,

    answers: answers.map((a) => ({
      text: `<div>${a.text}</div>`,
      correct: a.correct
    })),

    behaviour: {
      enableRetry: options.enableRetry ?? true,
      enableSolutionsButton: options.enableSolutionsButton ?? true,
      enableCheckButton: options.enableCheckButton ?? true,
      randomAnswers: options.randomAnswers ?? false
    },

    copyright: {
      author: DEFAULT_AUTHOR,
      license: DEFAULT_LICENSE
    }
  };

  if (options.hint) {
    content.hint = `<p>${options.hint}</p>`;
  }

  if (options.correctFeedback) {
    content.correctFeedback = `<p>${options.correctFeedback}</p>`;
  }

  if (options.incorrectFeedback) {
    content.incorrectFeedback = `<p>${options.incorrectFeedback}</p>`;
  }

  if (options.confirmCheck) {
    content.confirmCheck = {
      header: options.confirmCheck.header || "Doğrulama",
      body: options.confirmCheck.body || "Emin misiniz?",
      cancelLabel: options.confirmCheck.cancelLabel || "İptal",
      confirmLabel: options.confirmCheck.confirmLabel || "Tamam"
    };
  }

  if (Array.isArray(options.overallFeedback) && options.overallFeedback.length > 0) {
    content.overallFeedback = options.overallFeedback;
  }

  if (options.passPercentage !== undefined) {
    content.passPercentage = Number(options.passPercentage);
  }

  return content;
}
