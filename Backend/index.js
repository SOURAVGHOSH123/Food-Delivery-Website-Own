import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import connectDb from './config/db.js'
import authRouter from './routes/authRouter.js'
const app = express()
const port = process.env.PORT || 5000
import cors from 'cors'
import cookieParser from 'cookie-parser'
import userRouter from './routes/userRouter.js'
import itemRouter from './routes/itemRouter.js'
import shopRouter from './routes/shopRouter.js'

app.use(express.json())             // middleware: declare otherwise it show undefined
app.use(cookieParser())            // middleware: all token parse into cookie
app.use(cors({                      // middleware: connect frontend to backend
   origin: "http://localhost:5173",
   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
   credentials: true
}))
app.use("/api/auth", authRouter)    // middleware: store all auth route in 'api/auth'
app.use("/api/user", userRouter)    // middleware: store all user route in 'api/user'
app.use("/api/item", itemRouter)    // middleware: store all items route in 'api/item'
app.use("/api/shop", shopRouter)    // middleware: store all shop route in 'api/shop'
// app.options("*", cors());


app.listen(port, () => {
   connectDb()
   console.log(`App is running on port ${port}`);
})