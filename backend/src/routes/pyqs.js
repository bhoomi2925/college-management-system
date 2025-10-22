import express from "express";
import multer from "multer";
import Pyq from "../models/Pyq.js";

const router = express.Router();

// Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ✅ Upload PYQ
router.post("/upload", upload.single("pyq"), async (req, res) => {
  try {
    const file = req.file;
    const { uploaderName, name, subject, semester, course, university } = req.body;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newPyq = new Pyq({
      uploaderName,
      name,
      subject,
      semester,
      course,
      university,
      filename: file.originalname,
      mimeType: file.mimetype,
      data: file.buffer,
    });

    await newPyq.save();
    res.status(201).json({ message: "PYQ uploaded successfully!", pyq: newPyq });
  } catch (error) {
    console.error("❌ Upload Error:", error);
    res.status(500).json({ message: "Server error during upload" });
  }
});

// ✅ Fetch all PYQs
router.get("/", async (req, res) => {
  try {
    const pyqs = await Pyq.find().select(
      "uploaderName name subject semester course university filename createdAt"
    );
    res.json(pyqs);
  } catch (error) {
    console.error("❌ Fetch Error:", error);
    res.status(500).json({ message: "Error fetching PYQs" });
  }
});

// ✅ Download specific PYQ (from MongoDB)
router.get("/:id", async (req, res) => {
  try {
    const pyq = await Pyq.findById(req.params.id);

    if (!pyq) {
      return res.status(404).json({ message: "PYQ not found" });
    }

    // Send file as downloadable response
    res.set({
      "Content-Type": pyq.mimeType,
      "Content-Disposition": `attachment; filename="${pyq.filename}"`,
    });

    res.send(pyq.data);
  } catch (error) {
    console.error("❌ Download Error:", error);
    res.status(500).json({ message: "Error downloading PYQ" });
  }
});

export default router;
