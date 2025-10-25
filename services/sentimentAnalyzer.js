import { pipeline } from "@xenova/transformers";

let sentiment;

export async function analyzeSentiment(text) {
  if (!sentiment)
    sentiment = await pipeline(
      "sentiment-analysis",
      "cardiffnlp/twitter-roberta-base-sentiment-latest"
    );

  const result = await sentiment(text);
  const { label, score } = result[0];
  let sentimentScore = 0;

  if (label.includes("Positive")) sentimentScore = 90 * score;
  else if (label.includes("Neutral")) sentimentScore = 60 * score;
  else sentimentScore = 40 * score;

  return { label, sentimentScore };
}
