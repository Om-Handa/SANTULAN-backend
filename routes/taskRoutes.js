import express from "express";
import protectAPI from "../middlewares/authMiddleware.js";
import {getTasks,assignDailyTasks,getMyTasks,completeTask} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", protectAPI, getTasks);

router.post("/assign-daily", protectAPI, assignDailyTasks);

router.get("/my-tasks", protectAPI, getMyTasks);

router.patch("/complete/:id", protectAPI, completeTask);

export default router;