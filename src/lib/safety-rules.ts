import { QuizQuestion, SafetyTopicFlag } from "@/types/dashboard";

export interface RuleEvaluationResult {
  needsParentChat: boolean;
  flaggedTopic: SafetyTopicFlag | null;
  coachingTitle: string;
  coachingTip: string;
}

/**
 * Pure rule-based safety uncertainty check (NO AI).
 * Evaluates missed quiz questions on key safety topics so parents receive
 * a gentle, private conversation prompt—never treating quiz misses as
 * proof of harm.
 */
export function evaluateSafetyQuizUncertainty(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): RuleEvaluationResult {
  const missed = questions.filter((q) => selectedAnswers[q.id] !== q.correctIndex);
  if (missed.length === 0) {
    return {
      needsParentChat: false,
      flaggedTopic: null,
      coachingTitle: "",
      coachingTip: "",
    };
  }

  const priorityOrder: SafetyTopicFlag[] = [
    "unsafe_secrets",
    "body_autonomy",
    "saying_no",
    "respect_protector",
  ];

  for (const topic of priorityOrder) {
    const match = missed.find((q) => q.safetyTopic === topic);
    if (match) {
      return {
        needsParentChat: true,
        flaggedTopic: topic,
        ...getGentleCoachingCopy(topic),
      };
    }
  }

  return {
    needsParentChat: false,
    flaggedTopic: null,
    coachingTitle: "",
    coachingTip: "",
  };
}

function getGentleCoachingCopy(topic: SafetyTopicFlag): {
  coachingTitle: string;
  coachingTip: string;
} {
  switch (topic) {
    case "unsafe_secrets":
      return {
        coachingTitle: "Talk gently about secrets vs. surprises",
        coachingTip:
          "Your child paused on a question about keeping secrets from parents. Reassure them calmly this week that safe adults are never angry when told an unsafe secret.",
      };
    case "body_autonomy":
      return {
        coachingTitle: "Practice everyday body-boundary choices",
        coachingTip:
          "Your child showed uncertainty on body autonomy. Try practicing choices at home—like offering a wave or high-five instead of a hug.",
      };
    case "saying_no":
      return {
        coachingTitle: "Practice a calm, strong 'No'",
        coachingTip:
          "Role-play saying 'No, stop!' in a clear voice and walking straight to a trusted adult.",
      };
    case "respect_protector":
      return {
        coachingTitle: "Model respect and being a protector together",
        coachingTip:
          "Talk together—including fathers and boys—about how real strength means listening when someone says 'stop' and speaking up kindly.",
      };
  }
}
