import mongoose from "mongoose";

//database connection
const connDB = async()=>{

    try {
         const conn = await mongoose.connect(process.env.MONGO_URL)
       
    console.log(`Database connected successfully ${mongoose.connection.host}`.bgGreen.white)

    } catch (error) {
    console.log("erron in connecting DB".bgRed.white)
        
    }

}

export default connDB;
