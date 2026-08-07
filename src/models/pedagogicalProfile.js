export function createPedagogicalProfile() {
  return {
    domain: "",
    learnerAction: "",
    taxonomy: "",
    levelOrder: "",
    media: "",
    evaluation: "",
    activitySuggestions: [],
    confidence: 0
  };
}

export function isPedagogicalProfile(profile) {
  return Boolean(
    profile &&
      typeof profile.domain === "string" &&
      typeof profile.learnerAction === "string" &&
      typeof profile.taxonomy === "string" &&
      typeof profile.levelOrder === "string" &&
      typeof profile.media === "string" &&
      typeof profile.evaluation === "string"
  );
}

export function formatPedagogicalProfile(profile = {}) {
  return {
    domain: profile.domain || "-",
    learnerAction: profile.learnerAction || "-",
    taxonomy: profile.taxonomy || "-",
    levelOrder: profile.levelOrder || "-",
    media: profile.media || "-",
    evaluation: profile.evaluation || "-",
    activitySuggestions: profile.activitySuggestions || [],
    confidence:
      typeof profile.confidence === "number"
        ? profile.confidence
        : 0
  };
}