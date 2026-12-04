import mongoose from 'mongoose'

const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true, trim: true },
    company: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    type: { type: String, default: 'fullstack' },
    description: { type: String, required: true, trim: true },
    responsibilities: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
)

const Experience = mongoose.model('Experience', experienceSchema)

export default Experience
