import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import connectDB from './config/db.js'

import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import assessmentRoutes from "./routes/assessmentRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config()

connectDB()

const app=express()

app.use(express.json())

app.get('/', (req,res)=>{
    res.json({
        success:"True",
        message:"SANTULAN API Running"
    })
})

app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/assessment",assessmentRoutes)
app.use("/api/tasks",taskRoutes)


const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server Running on port ${PORT}`)
})