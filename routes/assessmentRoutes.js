import express from "express";
import protectAPI from "../middlewares/authMiddleware.js";
import {submitAssessment,getAssessmentHistory, checkAssessmentStatus} from "../controllers/assessmentController.js";

const router = express.Router();

router.post("/submit", protectAPI, submitAssessment);
router.get("/history", protectAPI, getAssessmentHistory);
router.get("/status", protectAPI, checkAssessmentStatus);

export default router;