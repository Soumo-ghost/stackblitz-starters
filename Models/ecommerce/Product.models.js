import mongoose from "mongoose"
const productSchema=new mongoose.Schema(
  {
    discription:{
      required:true,
      type:String,

    },
    name:{
      required:true,
      type:String,

    },
    productImage:{
      type:String//it for other website to give us data dont use database to store buffer
    },
  price:{
    default:0,
      type:Number,
  },
  catagort:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Catagories",
    required:true
  },
  owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
}


  },{timestamps:true})

export const Product=mongoose.model("Product",productSchema)