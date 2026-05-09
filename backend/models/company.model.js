import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
     description:{
        type: String,
        
    },
     location:{
        type: String,
    
    },
    logo:{
        type: String, // url to companyy logo
        
        
    },
     userId:{
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required:true
    },

},{timestamps:true})

export const Company = mongoose.model("Company", companySchema)