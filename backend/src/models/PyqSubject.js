import mongoose from 'mongoose';

const PyqSubjectSchema = new mongoose.Schema({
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

// Prevent creating a duplicate subject in the same semester (within this collection)
PyqSubjectSchema.index({ name: 1, semester: 1 }, { unique: true });

// Note: Mongoose will automatically name the collection "pyqsubjects"
const PyqSubject = mongoose.model('PyqSubject', PyqSubjectSchema);

export default PyqSubject;