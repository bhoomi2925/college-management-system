import express from "express"
import { authRequired } from "../middleware/auth.js"
import Schedule from "../models/Schedule.js"

const router = express.Router()

// List schedules for a month: ?month=YYYY-MM
router.get("/", authRequired, async (req, res) => {
  const { month } = req.query
  const filter = { userId: req.user.id }
  if (month) {
    const [y, m] = month.split("-").map(Number)
    const start = new Date(y, m - 1, 1)
    const end = new Date(y, m, 0, 23, 59, 59, 999)
    filter.date = { $gte: start, $lte: end }
  }
  const docs = await Schedule.find(filter).sort({ date: 1 })
  res.json(docs)
})

// Upsert a day schedule
router.post("/", authRequired, async (req, res) => {
  const { date, items } = req.body
  if (!date) return res.status(400).json({ error: "date required (YYYY-MM-DD)" })
  const day = new Date(date + "T00:00:00Z")
  const doc = await Schedule.findOneAndUpdate(
    { userId: req.user.id, date: day },
    { $set: { items: items || [] } },
    { new: true, upsert: true },
  )
  res.json(doc)
})

export default router
