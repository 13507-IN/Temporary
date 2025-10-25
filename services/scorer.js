export function calculateAIScore({
  sentimentScore,
  relevanceScore,
  clarityScore,
  diversityScore,
}) {
  const weights = {
    sentiment: 0.25,
    relevance: 0.3,
    clarity: 0.25,
    diversity: 0.2,
  };

  const finalScore =
    sentimentScore * weights.sentiment +
    relevanceScore * weights.relevance +
    clarityScore * weights.clarity +
    diversityScore * weights.diversity;

  // Generate intelligent explanation
  let explanation = [];
  if (relevanceScore > 80) explanation.push("Strong alignment with target category.");
  if (sentimentScore > 80) explanation.push("Positive and ambitious project tone.");
  if (clarityScore > 80) explanation.push("Clear and concise proposal writing.");
  if (diversityScore > 80) explanation.push("Rich vocabulary and originality detected.");

  if (explanation.length < 2)
    explanation.push("Proposal shows potential but needs better structure or relevance.");

  return {
    aiScore: Math.round(finalScore),
    explanation: explanation.join(" "),
  };
}
