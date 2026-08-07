export function generateDialogCardsTemplate(context = {}) {
  const {
    title = "Kavram Kartları",
    metadata = {},
    content,
    dialogs,
    pedagogicalContext = {}
  } = context;

  const defaultContent = {
    dialogs: [
      { text: "Kavram 1", answer: "Karşılık 1" },
      { text: "Kavram 2", answer: "Karşılık 2" }
    ]
  };

  return {
    activityType: "dialogCards",
    title,
    metadata,
    content: content || (dialogs ? { dialogs } : defaultContent),
    pedagogicalContext
  };
}
