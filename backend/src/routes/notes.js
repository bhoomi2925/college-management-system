// routes/notes.js
import express from "express";
import multer from "multer";
import mongoose from "mongoose";
import Note from "../models/Note.js";

const router = express.Router();

const storage = multer.memoryStorage();

// MODIFICATION: Add limits to the multer configuration
const upload = multer({
  storage,
  limits: {
    // Set file size limit to 15MB (15 * 1024 * 1024 bytes)
    fileSize: 15 * 1024 * 1024,
  },
});

// --- Upload Note ---
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { uploaderName, name, subject, semester, course, university } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ message: "No file uploaded" });

    const newNote = new Note({
      uploaderName,
      name,
      subject,
      semester,
      course,
      university,
      filename: file.originalname,
      mimeType: file.mimetype,
      data: file.buffer
    });

    await newNote.save();
    res.status(201).json({ message: "Note uploaded successfully", note: newNote });
  } catch (error) {
    // MODIFICATION: Add specific error handling for Multer
    if (error instanceof multer.MulterError) {
      // This will trigger if the file is larger than the 15MB limit
      return res.status(400).json({ message: "File is too large. Maximum size is 15MB." });
    }
    // For all other errors
    console.error(error);
    res.status(500).json({ message: "Server error during upload." });
  }
});

// --- Get All Notes ---
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// --- Download Note ---
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "Invalid ID" });

    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    res.set({
      "Content-Type": note.mimeType,
      "Content-Disposition": `attachment; filename="${note.filename}"`,
    });
    res.send(note.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// --- Delete Note (Only uploader can delete) ---
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req.query; // pass uploader name/userId from frontend

    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "Invalid ID" });

    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    if (note.uploader !== user) {
      return res.status(403).json({ message: "You are not allowed to delete this note" });
    }

    await Note.deleteOne({ _id: id });
    res.json({ ok: true, message: "Note deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete note" });
  }
});

export default router;
