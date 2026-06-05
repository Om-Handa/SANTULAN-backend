import mongoose from "mongoose";

const assessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    phq9Answers:{
      type:[Number],
      required:true
    },

    gad7Answers:{
      type:[Number],
      required:true
    },

    depressionScore: {
      type: Number,
      required: true,
    },

    anxietyScore: {
      type: Number,
      required: true,
    },

    depressionSeverity: {
      type: String,
      enum: ["low", "moderate", "high"],
      required: true,
    },

    anxietySeverity: {
      type: String,
      enum: ["low", "moderate", "high"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const assessment = mongoose.models.assessment || mongoose.model("assessment", assessmentSchema);

export default assessment;