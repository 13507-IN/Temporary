// /routes/proposalRoutes.js
import express from "express";
import multer from "multer";
import path from "path";
import {
	analyzeProposalController,
	getProposalsController,
	getProposalByIdController,
} from "../controllers/proposalController.js";

const router = express.Router();

// Multer config - store uploads in ./public/uploads
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.join(process.cwd(), "public", "uploads"));
	},
	filename: function (req, file, cb) {
		const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
		cb(null, unique + path.extname(file.originalname));
	},
});

const upload = multer({ storage });

// Create proposal (with optional file)
router.post("/submit-proposal", upload.single("file"), analyzeProposalController);

// List proposals
router.get("/proposals", getProposalsController);

// Get single proposal
router.get("/proposals/:id", getProposalByIdController);

export default router;
