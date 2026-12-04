import mongoose from 'mongoose'

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    icon: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    row: { type: Number, required: true, min: 1, max: 4 },
    color: { type: String, default: '#7042f8' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
)

const Skill = mongoose.model('Skill', skillSchema)

export default Skill
