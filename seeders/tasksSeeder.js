import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Task from "../models/task.js";
import tasksData from "../data/tasksData.js";

dotenv.config();

const seedTasks = async () => {
  try {
    await connectDB();
    await Task.deleteMany();
    await Task.insertMany(tasksData);
    console.log("✅ Tasks Seeded Successfully");
    process.exit();
  } 
  catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedTasks();