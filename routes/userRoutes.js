import express from "express";
import protectAPI from "../middlewares/authMiddleware.js";
import { getProfile } from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", protectAPI, getProfile);

export default router;