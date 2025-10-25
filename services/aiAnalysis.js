import { summarizeProposal } from "./summarizer.js";
import { analyzeSentiment } from "./sentimentAnalyzer.js";
import { evaluateText } from "./textEvaluator.js";
import { calculateAIScore } from "./scorer.js";

export async function analyzeProposalAdvanced(text, impactCategory) {
  try {
    // Step 1: Summarize the proposal
    const summary = await summarizeProposal(text);

    // Step 2: Sentiment analysis
    const { label, sentimentScore } = await analyzeSentiment(summary);

    // Step 3: Evaluate clarity and relevance
    const { relevanceScore, clarityScore, diversityScore } = evaluateText(
      text,
      impactCategory
    );

    // Step 4: Combine into final AI score
    const { aiScore, explanation } = calculateAIScore({
      sentimentScore,
      relevanceScore,
      clarityScore,
      diversityScore,
    });

    return {
      summary,
      sentiment: label,
      aiScore,
      metrics: { relevanceScore, clarityScore, diversityScore, sentimentScore },
      explanation,
    };
  } catch (error) {
    console.error("AI analysis failed:", error);
    throw error;
  }
}
