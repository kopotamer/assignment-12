import express from "express";
import path from "node:path";
import type{ Express,   Request,  Response } from "express";
import { config } from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit,{type RateLimitRequestHandler} from "express-rate-limit";
config({ path: path.resolve( "./config/.env.dev") });
import authRouter from "./modules/auth/auth.controller"
import { globalErrorHandler } from "./utils/response/error.response";
import connectDB from "./DB/connection";



const limiter:RateLimitRequestHandler = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100,
    message:{
        status: 429,
        message:"Too many requests from this IP, please try later"
    }
})

export const bootstrap =async ():Promise<void>=>{

const app : Express= express()
const port:number =Number (process.env.PORT) || 5000

app.use(cors(), express.json(), helmet());//global middleware
app.use(limiter);
await connectDB();

app.get('/users', (req:Request, res:Response) => {
  return res.status(200).json({message:"Hello World!"})
})

app.use("/api/auth", authRouter);
app.use(globalErrorHandler);


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})


} 