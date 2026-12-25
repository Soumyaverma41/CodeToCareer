import mongoose from 'mongoose';

const aptitudeQuestionSchema = new mongoose.Schema({
  category: { 
    type: String, 
    enum: ['Quantitative', 'Logical Reasoning', 'Verbal Ability'], 
    default: 'Quantitative' 
  },
  topic: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  answerIndex: { type: Number, required: true },
  explanation: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

aptitudeQuestionSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    if (ret.createdBy) ret.createdBy = ret.createdBy.toString();
    delete ret.__v;
    return ret;
  }
});

export const AptitudeQuestion = mongoose.model('AptitudeQuestion', aptitudeQuestionSchema);
