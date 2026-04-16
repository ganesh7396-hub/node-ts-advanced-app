import mongoose from "mongoose";
import { env } from "./env";

export const connectDB=async()=>{

    try {
        await mongoose.connect(env.MONGO_URI!)
        console.log(" Connected database ")
    } catch (error) {
        console.log(error)
            process.exit(1);

        
    }
}