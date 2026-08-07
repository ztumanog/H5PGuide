import {
  DEFAULT_AUTHOR,
  DEFAULT_LICENSE
} from "./metadata.js";

export function buildSingleChoiceH5P(question, answers) {
  return {
    question: `<p>${question}</p>`,
    answers: answers.map((a) => ({
      text: `<div>${a.text}</div>`,
      correct: a.correct
    })),
    behaviour: {
      enableRetry: true,
      enableSolutionsButton: true,
      enableCheckButton: true,
      randomAnswers: false
    },
    copyright: {
      author: DEFAULT_AUTHOR,
      license: DEFAULT_LICENSE
    }
  };
}
