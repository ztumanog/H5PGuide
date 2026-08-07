import { generateDialogCardsTemplate } from "../templates/dialogCardsTemplate.js";
import { generateSingleChoiceTemplate } from "../templates/singleChoiceTemplate.js";

function normalizeActivityType(activityType = "") {
  return String(activityType)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function buildTemplateContext(context = {}, step = {}) {
  const title = step.title || context.title;
  const metadata = {
    ...(context.metadata || {}),
    ...(step.metadata || {}),
    ...(step.objective ? { objective: step.objective } : {}),
    ...(step.bloomLevel ? { bloomLevel: step.bloomLevel } : {}),
    ...(step.studentAction ? { studentAction: step.studentAction } : {})
  };

  const pedagogicalContext = {
    ...(context.pedagogicalContext || {}),
    ...(step.pedagogicalContext || {}),
    ...(step.bloomLevel ? { bloomLevel: step.bloomLevel } : {}),
    ...(step.studentAction ? { studentAction: step.studentAction } : {})
  };

  return {
    ...context,
    ...step,
    title,
    metadata,
    profile: context.profile,
    content: context.content || step.content,
    pedagogicalContext
  };
}

export function generateTemplate(activityTypeOrOptions, context = {}) {
  const isOptions =
    typeof activityTypeOrOptions === "object" &&
    activityTypeOrOptions !== null &&
    !Array.isArray(activityTypeOrOptions);

  const activityType = isOptions
    ? activityTypeOrOptions.activityType
    : activityTypeOrOptions;
  const step = isOptions ? activityTypeOrOptions.step : null;

  const templateContext = buildTemplateContext(context, step || {});

  switch (normalizeActivityType(activityType)) {
    case "dialogcards":
      return generateDialogCardsTemplate(templateContext);
    case "singlechoiceset":
    case "singlechoice":
      return generateSingleChoiceTemplate(templateContext);
    default:
      return null;
  }
}
