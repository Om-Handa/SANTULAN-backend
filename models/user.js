import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    mentalState: {
        depression: {
            type: Number,
            default: 0
        },

        anxiety: {
            type: Number,
            default: 0
        },

        depressionSeverity: {
            type: String,
            enum: ["low", "moderate", "high"],
            default: "low"
        },

        anxietySeverity: {
            type: String,
            enum: ["low", "moderate", "high"],
            default: "low"
        }
    },

    lastAssessmentDate:{ 
        type:Date,
        default:Date.now()
    },

    nextAssessmentDate:{ 
        type:Date,
        default:()=>{
            const date=new Date()
            date.setDate(date.getDate()+14)
            return date
        }
    }
},
    {
        timestamps: true
    }
)

const User= mongoose.models.User || mongoose.model("User", userSchema)

export default User;