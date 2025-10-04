import 'dotenv/config'
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import {errorHandler} from "./utils/Error.js"


const app = express()

const corsOptions = {
    origin: process.env.CORS_ORIGIN,
    credentials: true
}

app.use(cors(corsOptions))

console.log("CORS origin used in app:", corsOptions.origin);

app.use(express.json({
    limit: "20kb"
}))

app.use(express.urlencoded({extended: true, limit: "20kb"}))
app.use(express.static("public"))

app.use(cookieParser())

import userRouter from "./routes/user.routes.js"

app.use("/api/v0/studentdb", userRouter)
app.use(errorHandler)


export {app}