import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import websiteRouter from "./routes/website.routers.js"
import payment from "./routes/paymet.routes.js";

dotenv.config()
const app=express()
const port=process.env.PORT || 5000

app.use(express.json())
app.use(cookieParser())
app.use(cors({
     origin: [
    "https://genpixor-ai-1.onrender.com",  // Render default
    "https://www.genpixor.com"             // Custom domain
  ],
    credentials:true
}))

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/website", websiteRouter)
app.use("/api/payment", payment);

app.listen(port,()=>{
    console.log("server started")
    connectDb()
})
