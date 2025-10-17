import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  emoji: { type: String, default: '📚' },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  streak: { type: Number, default: 0, min: 0 },
}, { timestamps: true });

export default mongoose.model('Skill', SkillSchema);
