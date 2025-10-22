import mongoose from "mongoose"

const noteSchema = new mongoose.Schema({
  uploaderName: { 
    type: String, 
    required: true 
  },
  name: { 
    type: String, 
    required: true 
  },
   subject: { 
    type: String, 
    required: true 
  },
   semester: { 
    type: Number, 
    required: true 
  },
   course: { 
    type: String, 
    required: true 
  },
   university: { 
    type: String, 
    required: true 
  },
   filename: { 
    type: String, 
    required: true 
  },
   mimeType: { 
    type: String, 
    required: true 
  },
   data: { 
    type: Buffer, 
    required: true 
  },
   createdAt: { 
    type: Date, 
    default: Date.now 
  },
})

export default mongoose.model("Note", noteSchema)
