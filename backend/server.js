import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from "./routes/authRoutes.js"
import cors from "cors"

dotenv.config();
const app = express();
app.use(express.json())
connectDB();
const PORT = process.env.PORT || 8000

app.get('/', (req, res) => {
    res.send("Backend is running")
})
app.use("/api/auth", authRoutes)

app.listen(PORT, () => {
    console.log('server is running on PORT 5000');
})