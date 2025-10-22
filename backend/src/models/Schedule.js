import mongoose from "mongoose"

const scheduleSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    date: { type: Date, required: true, index: true }, // day-level
    items: [
      {
        title: String,
        startTime: String, // "09:00"
        endTime: String, // "10:30"
        description: String,
      },
    ],
  },
  { timestamps: true },
)

export default mongoose.model("Schedule", scheduleSchema)
