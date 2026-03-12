import express from "express";
import dotenv from "dotenv"

import connectDB from "./src/config/db.js"
import authRouter from "./src/routes/authRouter.js"

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended:true }));

app.get("/", (req,res)=>{
    res.send("Healthy");
})

app.use("/12_module_b/api", authRouter)

connectDB()
.then(console.log("connected to mongo")).then(
    app.listen(process.env.PORT, ()=>{
        console.log("Server is up")
    })
)