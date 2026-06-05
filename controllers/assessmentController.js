import Assessment from "../models/assessment.js";
import User from "../models/User.js";

import { getPHQ9Severity, getGAD7Severity, } from "../utils/severityCalculator.js";

export const submitAssessment = async (req, res) => {
  try {
    const { phq9Answers, gad7Answers } = req.body;

    const depressionScore = phq9Answers.reduce((sum, val) => sum + val, 0);
    const anxietyScore = gad7Answers.reduce((sum, val) => sum + val,0);

    const depressionSeverity= getPHQ9Severity(depressionScore);

    const anxietySeverity= getGAD7Severity(anxietyScore);

    const assessment = await Assessment.create({
      user: req.user._id,
      phq9Answers,
      gad7Answers,
      depressionScore,
      anxietyScore,
      depressionSeverity,
      anxietySeverity,
    });

    await User.findByIdAndUpdate(req.user._id, {
      mentalState: {
        depression: depressionScore,
        anxiety: anxietyScore,
        depressionSeverity,
        anxietySeverity,
      },

      lastAssessmentDate: new Date(),
      nextAssessmentDate: new Date(Date.now()+14*24*60*60*1000)
    });

    res.status(201).json({
      success: true,
      assessment,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAssessmentHistory =
  async (req, res) => {
    try {
      const history = await Assessment.find({user: req.user._id,}).sort({createdAt: -1,});

      res.json({
        success: true,
        history,
      });
    } 
    catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

export const checkAssessmentStatus = async (req, res)=>{
  try {
    const user = await User.findById(req.user._id);

    const now = new Date();
    const assessmentDue = now >= user.nextAssessmentDate;

    res.json({
      success: true,
      assessmentDue,
      nextAssessmentDate:
        user.nextAssessmentDate,
    });

  } 
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};