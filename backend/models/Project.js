import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    technologies: [{ type: String, trim: true }],
    github: { type: String, default: 'https://github.com/yashdhonde88' },
    demo: { type: String, default: '#' },
    featured: { type: Boolean, default: false },
    stars: { type: Number, default: 0, min: 0 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
)

const Project = mongoose.model('Project', projectSchema)

export default Project
