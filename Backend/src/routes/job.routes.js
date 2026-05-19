import express from "express";
import { createJob, getJobs, getJobById } from "../controllers/job.controller.js";

const router = express.Router();

router.post("/create", createJob);
router.get("/", getJobs);
router.get("/:id", getJobById);

export default router;
