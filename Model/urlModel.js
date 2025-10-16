import mongoose from "mongoose";
//schema
        const urlSchema = new mongoose.Schema({
            originalUrl:{
                type:String,
                required:true
            },
            shortUrl:{
                type:String,
                required:true,
                unique:true
            }
        },{timestamps:true})
        
export default mongoose.model("urls",urlSchema)