import express from "express";
import { getMyResearch, submitResearch } from "../controllers/research.controller.js";

const router = express.Router();

router.get("/my", getMyResearch);
router.post("/submit", submitResearch);

export default router;
