import {
  DEFAULT_AUTHOR,
  DEFAULT_LICENSE,
  DEFAULT_ORGANIZATION
} from "./metadata.js";
import { L } from "./localization.js";

export function buildDialogCardsH5P(cards) {
  return {
    mode: "normal",
  
    dialogs: cards.map((card) => ({
      text: `<p>${card.front}</p>`,
      answer: `<p>${card.back}</p>`,
      tips: {},
      image: {
        path: "",
        mime: "image/png",
        copyright: {
          author: DEFAULT_AUTHOR,
          license: DEFAULT_LICENSE
        }
      },
      audio: []
    })),
  
    behaviour: {
      enableRetry: true,
      disableBackwardsNavigation: false,
      scaleTextNotCard: false,
      randomCards: false,
      maxProficiency: 5,
      quickProgression: false
    },
  
    title: "<p>Dialog Cards Set</p>",
    description: `<p>${DEFAULT_ORGANIZATION} tarafından üretildi.</p>`,

    answer: L.showAnswer,
    next: L.next,
    prev: L.prev,
    retry: L.retry,

    summary: L.summary,
    startOver: L.startOver,
    cardsLeft: L.cardsLeft,

    cardFrontLabel: L.cardFrontLabel,
    cardBackLabel: L.cardBackLabel,
  };
}
