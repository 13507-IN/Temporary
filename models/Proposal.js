import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  impactCategory: { type: String },
  amount: { type: Number },
  fileUrl: { type: String },
  creator: { type: String },
  status: { type: String, default: "pending" },
  votes: { type: Number, default: 0 },
  totalVotes: { type: Number, default: 100 },
  aiScore: Number,
  summary: String,
  sentiment: String,
  metrics: {
    relevanceScore: Number,
    clarityScore: Number,
    diversityScore: Number,
    sentimentScore: Number,
  },
  explanation: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Proposal", proposalSchema);
