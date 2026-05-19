import express from "express";
import { createSmartCard, getSmartCard } from "../controllers/smartcard.controller.js";

const router = express.Router();

router.post("/create", createSmartCard);
router.get("/:userId", getSmartCard);

export default router;
