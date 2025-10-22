import express from 'express';
import PyqSubject from '../models/PyqSubject.js';
const router = express.Router();

// @route   GET /api/pyq-subjects
// @desc    Get all created PYQ Subjects
router.get('/', async (req, res) => {
  try {
    const subjects = await PyqSubject.find().sort({ name: 1 });
    res.json(subjects);
  } catch (error) {
    console.error("Error fetching PYQ subjects:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/pyq-subjects/create
// @desc    Creates a new, persistent PYQ subject for a semester
router.post('/create', async (req, res) => {
  // ... your existing POST logic remains unchanged
  const { semester, subjectName } = req.body;
  if (!semester || !subjectName) {
    return res.status(400).json({ message: 'Semester and subject name are required.' });
  }
  try {
    const existingSubject = await PyqSubject.findOne({ name: subjectName, semester: semester });
    if (existingSubject) {
      return res.status(409).json({ message: 'This PYQ subject already exists in this semester.' });
    }
    const newPyqSubject = new PyqSubject({ name: subjectName, semester: semester });
    await newPyqSubject.save();
    res.status(201).json({ 
      message: 'PYQ Subject created successfully',
      subject: newPyqSubject
    });
  } catch (error) {
    console.error("Error creating PYQ subject:", error);
    res.status(500).json({ message: 'Server error while creating PYQ subject.' });
  }
});

export default router;