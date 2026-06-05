import bcrypt from 'bcrypt'
import User from "../models/user.js";
import generateToken from "../utils/generateToken.js"
import { json } from 'express';

export const registerUser= async (req,res)=>{
    try{
        const {name, email, password}=req.body;
        
        const existingUser= await User.findOne({email})

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User Exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        const userResponse={
            _id:user._id,
            name:user.name,
            email:user.email
        }

        res.status(201).json({
            success:true,
            token: generateToken(user._id),
            user: userResponse
        })
    }catch(error){
        res.status(500).json({
            success:true,
            message:error.message
        })
    }
}

export const loginUser = async (req,res)=>{
    try{
        const {email, password}=req.body

        const user= await User.findOne({email})

        if(!user){
            return res.status(400).json({
                success:false,
                message:"Invalid Credentials"
            })
        }

        const isMatch= await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"Invalid Credentials"
            })
        }
        
        const userResponse={
            _id:user._id,
            name:user.name,
            email:user.email
        }
        
        res.json({
            success:true,
            token: generateToken(user._id),
            user: userResponse
        })
    }catch(error){
            res.status(500).json({
            success:true,
            message:error.message
        })
    }
}