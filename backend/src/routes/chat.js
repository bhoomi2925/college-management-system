import express from "express"
import { authRequired } from "../middleware/auth.js"
import Message from "../models/Message.js"

const router = express.Router()

router.get("/", authRequired, async (req, res) => {
  const { limit = 50 } = req.query
  const messages = await Message.find().sort({ createdAt: -1 }).limit(Number(limit)).populate("userId", "email")
  res.json(messages.reverse())
})

router.post("/", authRequired, async (req, res) => {
  const { text } = req.body
  if (!text) return res.status(400).json({ error: "Text required" })
  const msg = await Message.create({ userId: req.user.id, text })
  res.status(201).json(msg)
})

export default router
