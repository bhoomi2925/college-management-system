import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI 
const JWT_SECRET = process.env.JWT_SECRET

const router = express.Router()

router.get("/", (req, res) => {
  res.json({
    env: {
      mongodbUri: Boolean(MONGODB_URI),
      jwtSecret: Boolean(JWT_SECRET),
    },
    db: mongoose.connection.readyState === 1 ? "ok" : "disconnected",
  })
})

export default router
