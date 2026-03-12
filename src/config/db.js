import mongoose from "mongoose";

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
    }
    catch {
        console.log()
    }
}

export default connectDB;