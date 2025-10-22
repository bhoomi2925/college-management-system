import express from 'express';
import NoteSubject from '../models/NoteSubject.js';
const router = express.Router();

// @route   GET /api/note-subjects
// @desc    Get all created Note Subjects
router.get('/', async (req, res) => {
  try {
    const subjects = await NoteSubject.find().sort({ name: 1 });
    res.json(subjects);
  } catch (error) {
    console.error("Error fetching note subjects:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/note-subjects/create
// @desc    Creates a new, persistent Note subject for a semester
router.post('/create', async (req, res) => {
  // ... your existing POST logic remains unchanged
  const { semester, subjectName } = req.body;
  if (!semester || !subjectName) {
    return res.status(400).json({ message: 'Semester and subject name are required.' });
  }
  try {
    const existingSubject = await NoteSubject.findOne({ name: subjectName, semester: semester });
    if (existingSubject) {
      return res.status(409).json({ message: 'This Note subject already exists in this semester.' });
    }
    const newNoteSubject = new NoteSubject({ name: subjectName, semester: semester });
    await newNoteSubject.save();
    res.status(201).json({ 
      message: 'Note Subject created successfully',
      subject: newNoteSubject
    });
  } catch (error) {
    console.error("Error creating Note subject:", error);
    res.status(500).json({ message: 'Server error while creating Note subject.' });
  }
});

export default router;