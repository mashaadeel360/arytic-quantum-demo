import express from "express";
import { matchSkills, matchCulture } from "../controllers/match.controller.js";

const router = express.Router();

router.post("/skills", matchSkills);
router.post("/culture", matchCulture);

export default router;

