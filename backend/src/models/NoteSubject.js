import mongoose from 'mongoose';

const NoteSubjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  semester: {
    type: Number,
    required: true,
    min: 1,
    max: 8,
  },
}, { timestamps: true });

// Prevent creating a duplicate subject in the same semester
NoteSubjectSchema.index({ name: 1, semester: 1 }, { unique: true });

const NoteSubject = mongoose.model('NoteSubject', NoteSubjectSchema);

export default NoteSubject;