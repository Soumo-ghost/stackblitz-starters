import mongoose from "mongoose"
const patientSchema=new mongoose.Schema({
  name:{
    type:String,
    required: true
  },
  diagonsedWith:{
    type:String,
    required:true
  },
  address:{
    type:String,
    required:true
  },
  age:{
    type:Number,
    required:true
  },
  bolldgroup:{
    type:String,
    required:true
  },
  gender:{
    type:String,
    enum:["M","F","O"],
    required:true

  },
  addmitedIn:{
    Type:mongoose.Schema.Types.ObjectId,
    ref:"Hospital"
  }

},{timestamps:true})
export const Patient=mongoose.model("patient" , patientSchema)