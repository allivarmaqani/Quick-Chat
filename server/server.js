import express from 'express'
import "dotenv/config"
import cors from "cors" 
import http from "http"
import { connectDB } from './lib/db.js'

const app = express()
const server = http.createServer(app)

app.use(express.json({limit: "4mb"}))
app.use(cors())
app.use("/api/status" , (req , res)=> res.send("server is live"))

const PORT = process.env.PORT || 5000

// همه چیز داخل یک تابع async
const startServer = async () => {
  try {
    await connectDB()
    server.listen(PORT , ()=> console.log(`✅ server is running on PORT: ${PORT}`))
  } catch (err) {
    console.error("❌ Error starting server:", err)
  }
}

startServer()
