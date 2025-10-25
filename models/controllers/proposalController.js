import { analyzeProposalAdvanced } from "../services/aiAnalysis.js";
import Proposal from "../models/Proposal.js";

// Handles submission: accepts multipart/form-data (file optional)
export async function analyzeProposalController(req, res) {
  try {
    const { title, description, impactCategory, amount, creator } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, error: "title and description are required" });
    }

    const text = `${title}. ${description}.`;

    // Run AI analysis (summary, sentiment, scores)
    const result = await analyzeProposalAdvanced(text, impactCategory);

    // Prepare proposal document
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const proposal = new Proposal({
      title,
      description,
      impactCategory,
      amount: amount ? Number(amount) : undefined,
      fileUrl,
      creator,
      aiScore: result.aiScore,
      summary: result.summary,
      sentiment: result.sentiment,
      metrics: result.metrics,
      explanation: result.explanation,
    });

    await proposal.save();

    res.status(201).json({ success: true, data: proposal });
  } catch (error) {
    console.error("submit proposal failed:", error);
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getProposalsController(req, res) {
  try {
    const proposals = await Proposal.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: proposals });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function getProposalByIdController(req, res) {
  try {
    const { id } = req.params;
    const proposal = await Proposal.findById(id).lean();
    if (!proposal) return res.status(404).json({ success: false, error: "Proposal not found" });
    res.status(200).json({ success: true, data: proposal });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
