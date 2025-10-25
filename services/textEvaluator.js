export function evaluateText(text, impactCategory) {
  const clean = text.toLowerCase();

  // Keyword relevance
  const keywords = {
    Environment: ["climate", "carbon", "green", "sustainability", "energy"],
    Education: ["learning", "student", "education", "training", "school"],
    Finance: ["microfinance", "wallet", "loan", "crypto", "transaction"],
    OpenSource: ["code", "developer", "community", "opensource", "repo"],
  };

  const relevantWords = keywords[impactCategory] || [];
  const relevanceHits = relevantWords.filter((w) => clean.includes(w)).length;
  const relevanceScore = Math.min((relevanceHits / 5) * 100, 100);

  // Clarity check (shorter, more structured = better)
  const wordCount = clean.split(" ").length;
  const clarityScore =
    wordCount > 300 ? 60 : wordCount > 100 ? 80 : 95; // heuristic simplicity

  // Vocabulary richness
  const uniqueWords = new Set(clean.split(" ")).size;
  const diversityScore = Math.min((uniqueWords / wordCount) * 150, 100);

  return {
    relevanceScore,
    clarityScore,
    diversityScore,
  };
}
