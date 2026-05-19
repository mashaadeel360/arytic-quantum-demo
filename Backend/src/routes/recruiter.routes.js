import express from "express";
import { submitCandidate, getSubmissions } from "../controllers/recruiter.controller.js";

const router = express.Router();

router.post("/submit", submitCandidate);
router.get("/", getSubmissions);

export default router;
