import { Dimension, Personality } from "../types/quiz";
import { questions } from "../data/questions";
import { personalities } from "../data/personalities";

export function calculatePersonality(
  answers: Record<number, string>,
): Personality {
  // Initialize user scores vector
  const userScores: Record<Dimension, number> = {
    S1: 0,
    S2: 0,
    S3: 0,
    E1: 0,
    E2: 0,
    E3: 0,
    A1: 0,
    A2: 0,
    A3: 0,
    Ac1: 0,
    Ac2: 0,
    Ac3: 0,
    So1: 0,
    So2: 0,
    So3: 0,
  };

  // Tally up scores based on user answers
  Object.entries(answers).forEach(([questionIdStr, optionId]) => {
    const questionId = parseInt(questionIdStr, 10);
    const question = questions.find((q) => q.id === questionId);
    if (!question) return;

    const option = question.options.find((o) => o.id === optionId);
    if (!option || !option.scores) return;

    // Add option scores to user scores
    Object.entries(option.scores).forEach(([dimension, score]) => {
      userScores[dimension as Dimension] += score as number;
    });
  });

  // Calculate Euclidean distance to all personalities
  let bestMatch: Personality = personalities[0];
  let minDistance = Infinity;

  personalities.forEach((personality) => {
    let sumOfSquares = 0;

    // Check if the user hit the hidden DRUNK trigger
    if (answers[30] === "c" && personality.id === "DRUNK") {
      bestMatch = personality;
      minDistance = -1; // Force win
      return;
    }

    Object.keys(userScores).forEach((key) => {
      const dim = key as Dimension;
      const userVal = userScores[dim];
      const pVal = personality.radarScores[dim] || 0;

      sumOfSquares += Math.pow(userVal - pVal, 2);
    });

    const distance = Math.sqrt(sumOfSquares);
    if (distance < minDistance) {
      minDistance = distance;
      bestMatch = personality;
    }
  });

  return bestMatch;
}
