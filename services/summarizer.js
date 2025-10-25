import { pipeline } from "@xenova/transformers";

let summarizer;

export async function summarizeProposal(text) {
  if (!summarizer)
    summarizer = await pipeline("summarization", "Xenova/bart-large-cnn");

  const result = await summarizer(text, {
    max_length: 100,
    min_length: 40,
    do_sample: false,
  });

  return result[0].summary_text;
}
