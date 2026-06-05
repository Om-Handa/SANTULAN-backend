import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    severityTarget: {
      type: String,
      enum: ["low", "moderate", "high"],
      required: true,
    },

    category: {
      type: String,
      enum: [
        "yoga",
        "exercise",
        "reading",
        "creativity",
        "social"
      ],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Task =mongoose.models.Task || mongoose.model("Task", taskSchema);

export default Task;