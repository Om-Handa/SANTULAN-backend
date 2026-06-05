import mongoose from "mongoose";

const userTaskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    completed: {
      type: Boolean,
      default: false,
    },

    assignedDate: {
      type: Date,
      default: Date.now,
    },

    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const UserTask = mongoose.models.UserTask || mongoose.model("UserTask", userTaskSchema);

export default UserTask;