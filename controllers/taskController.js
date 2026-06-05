import User from "../models/User.js";
import Task from "../models/Task.js";
import UserTask from "../models/UserTask.js";

export const getTasks =
  async (req, res) => {
    try {
      const user = await User.findById(req.user._id);
      const severity = user.mentalState.depressionSeverity;
      const tasks = await Task.find({ severityTarget: severity });
      res.json({
        success: true,
        severity, tasks
      });
    }
    catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

export const assignDailyTasks = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingTasks = await UserTask.find({
      user: req.user._id, assignedDate: {
        $gte: today,
      },
    }).populate("task");

    if (existingTasks.length > 0) {
      return res.json({
        success: true,
        tasks: existingTasks,
      });
    }

    const user = await User.findById(req.user._id);

    const severity = user.mentalState.depressionSeverity;

    const tasks = await Task.aggregate([
      {
        $match: {
          severityTarget: severity,
        },
      },
      {
        $sample: {
          size: 3,
        },
      },
    ]);

    const assignedTasks = await Promise.all(tasks.map((task) => UserTask.create({
      user: req.user._id,
      task: task._id,
    })
    )
    );

    res.json({
      success: true,
      tasks: assignedTasks,
    });

  }
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyTasks = async (req, res) => {
  try {
    const tasks = await UserTask.find({ user: req.user._id, })
      .populate("task")
      .sort({
        assignedDate: -1,
      });

    res.json({
      success: true,
      tasks,
    });

  }
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const completeTask = async (req, res) => {
  try {

    const task = await UserTask.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    task.completed = true;
    task.completedAt = new Date();
    await task.save();

    res.json({
      success: true,
      task,
    });

  }
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};