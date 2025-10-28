import mongoose from "mongoose"
const medicalrecSchema=new mongoose.Schema({},{timestamps:true})
export const Medical=mongoose.model("Medical",medicalrecSchema)